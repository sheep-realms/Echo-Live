/* ============================================================
 * Echo-Live
 * Github: https://github.com/sheep-realms/Echo-Live
 * License: GNU General Public License 3.0
 * ============================================================
 */


class EchoLiveTools {
    constructor() {}

    static {
        echoLiveSystem.setupModule('echolive_tools', this);
    }

    /**
     * 生成 UUID
     * @returns {String} UUID
     */
    static getUUID() {
        if (window.crypto !== undefined && window.crypto.randomUUID !== undefined) return window.crypto.randomUUID();
        
        let timestamp = new Date().getTime();
        let perforNow = (typeof performance !== 'undefined' && performance.now && performance.now() * 1000) || 0;
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            let random = Math.random() * 16;
            if (timestamp > 0) {
                random      = (timestamp + random) % 16 | 0;
                timestamp   = Math.floor(timestamp / 16);
            } else {
                random      = (perforNow + random) % 16 | 0;
                perforNow   = Math.floor(perforNow / 16);
            }
            return (c === 'x' ? random : (random & 0x3) | 0x8).toString(16);
        });
    }

    /**
     * 解析段落格式样式
     * @param {Object} data 单一段落格式
     * @param {String[]} allowStyle 要解析的样式名称
     * @param {Object} options 选项
     * @param {Boolean} options.allow_class 允许 class 字段
     * @param {Boolean} options.allow_typewrite 允许 typewrite 字段
     * @returns {Object} 类与样式
     */
    static messageStyleGenerator(data, allowStyle = undefined, options = {}) {
        const {
            allow_class = true,
            allow_typewrite = true
        } = options;

        function __setClassAndStyle(styleData) {
            const value = data.style[styleData.name];
            if (
                typeof value === 'undefined' ||
                Array.isArray(value) ||
                typeof value === 'function' ||
                typeof value === 'symbol'
            ) return;

            if (styleData.is_style) {
                if (typeof data.style.style === 'undefined') return;
                style += data.style.style;
                return;
            }

            if (typeof value === 'boolean' && !value) return;

            if (typeof styleData.class !== 'undefined') {
                if (!Array.isArray(styleData.class)) styleData.class = [styleData.class];
                styleData.class.forEach(e => {
                    let v = value;
                    if (typeof value !== 'object') v = { value: v }

                    cls += EchoLiveTools.replacePlaceholders(e, v);
                    cls += ' ';
                });
            }

            if (typeof styleData.style !== 'undefined') {
                if (!Array.isArray(styleData.style)) styleData.style = [styleData.style];
                styleData.style.forEach(e => {
                    if (styleData.custom_style) {
                        let v = value;
                        if (typeof value !== 'object') v = { value: v }
                        
                        style += EchoLiveTools.replacePlaceholders(e, v);
                        style += ' ';
                    } else {
                        style += `${e}: ${value}; `;
                    }
                });
            }
        }

        function __checkAllow(styleName) {
            if (!Array.isArray(allowStyle)) return true;
            return allowStyle.includes(styleName);
        }

        let cls = '';
        if (allow_class && data?.class) {
            cls = data.class + ' ';
        }
        let style = '';
        if (allow_typewrite && data?.typewrite) cls += 'echo-text-typewrite '
        if (data?.style) {
            if (!config.advanced.performance.foreach_text_style_by_message_data) {
                echoLiveSystem.registry.forEach('text_style', e => {
                    if (__checkAllow(e.name)) __setClassAndStyle(e);
                });
            } else {
                for (const key in data.style) {
                    if (Object.prototype.hasOwnProperty.call(data.style, key)) {
                        let r = echoLiveSystem.registry.getRegistryValue('text_style', key);
                        if (r === undefined) continue;
                        if (__checkAllow(e.name)) __setClassAndStyle(r);
                    }
                }
            }
        }

        return {
            class: cls,
            style: style
        }
    }

    /**
     * 获取段落格式富文本
     * @param {String|Object|Object[]} message 
     * @param {String[]|undefined} allowStyle 要解析的样式名称
     * @param {Object} options 选项
     * @param {Boolean} options.allow_class 允许 class 字段
     * @param {Boolean} options.allow_typewrite 允许 typewrite 字段
     * @returns {String} DOM
     */
    static getMessageRichText(message, allowStyle = undefined, options = {}) {
        if (typeof message === 'string') {
            return EchoLiveTools.safeHTML(message);
        }
        if (typeof message !== 'object') return;
        if (!Array.isArray(message)) message = [message];

        let dom = '';
        let r;
        message.forEach(e => {
            r = {}
            if (typeof e !== 'string') r = EchoLiveTools.messageStyleGenerator(e, allowStyle, options);
            const plainText = EchoLiveTools.getMessagePlainText(e);
            dom += `<span class="${ r.class }" style="${ r.style }">${ EchoLiveTools.safeHTML(plainText) }</span>`
        });

        return dom;
    }

    /**
     * 获取段落格式纯文本内容
     * @param {String|Object|Object[]} message 段落格式
     * @param {Boolean} [HTMLFilter] 是否启用 HTML 过滤器
     * @param {Boolean} [noEmoji] 是否禁用表情符号
     * @param {RegExp} [regFilter] 过滤正则表达式
     * @param {String|Object|Object[]} [subTrack] 子轨道
     * @returns {String} 纯文本内容
     */
    static getMessagePlainText(message, HTMLFilter = false, noEmoji = false, regFilter = undefined, subTrack) {
        let str = '';

        if (typeof message == 'object' && message?.message !== undefined) message = message.message;
        if (typeof message == 'string') {
            str = message;
            if (HTMLFilter) str = str.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ {2}/g, '&nbsp; ').replace(/\n/g, '<br>');
            if (noEmoji)    str = str.replace(/\p{Emoji}/gu, '');
            if (regFilter instanceof RegExp) str = str.replace(regFilter, '');
            if (Array.isArray(subTrack)) {
                subTrack.forEach(e => {
                    str += '\n' + EchoLiveTools.getMessagePlainText(e, HTMLFilter, noEmoji, regFilter);
                });
            }
            return str;
        }
        if (typeof message == 'object' && !Array.isArray(message)) message = [message];
        if (!Array.isArray(message)) return;

        let rubyText;
        message.forEach(e => {
            if (typeof e === 'string') {
                str += e;
            } else {
                if (e?.data?.image !== undefined) {
                    str += ` [${ $t('file.picker.image') }] `;
                }
                if (e?.data?.emoji !== undefined && !noEmoji) {
                    try {
                        let emojiHakoCall = echoLiveSystem.lookup('emoji_hako');
                        if (emojiHakoCall === undefined) {
                            throw new Error('emojiHako is not defined');
                        }
                        let emoji = emojiHakoCall.getEmoji(e.data.emoji);
                        str += ` [${ $tc( emoji?.title, { before: 'emoji.' } ) }] `;
                    } catch (error) {
                        str += ` [${ e.data.emoji }] `;
                        console.warn('Get message plain text exception: ' + error.message)
                    }
                }
                str += e.text;
                if (e?.ruby !== undefined) {
                    rubyText = $t('localization.bracket', { text: e.ruby });
                    if (rubyText === 'localization.bracket') rubyText = `(${ rubyText })`;
                    str += rubyText;
                    rubyText = undefined;
                }
            }
        });

        if (HTMLFilter) str = str.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ {2}/g, '&nbsp; ').replace(/\n/g, '<br>');
        if (noEmoji)    str = str.replace(/\p{Emoji}/gu, '');
        if (regFilter instanceof RegExp) str = str.replace(regFilter, '');

        if (Array.isArray(subTrack)) {
            subTrack.forEach(e => {
                str += '\n' + EchoLiveTools.getMessagePlainText(e, HTMLFilter, noEmoji, regFilter);
            });
        }

        return str;
    }

    /**
     * 获取段落格式最终呈现的用户名
     * @param {String} username 初始用户名
     * @param {String|Object|Object[]} message 段落格式
     * @param {Boolean} [HTMLFilter] 是否启用 HTML 过滤器
     * @returns {String} 说话人
     */
    static getMessageUsername(username, message, HTMLFilter = false) {
        let u   = username;
        let u2  = message?.data?.customData?.username;
        if (typeof u2 == 'string') u = u2;

        if (Array.isArray(message.message)) {
            for (let i = message.message.length - 1; i >= 0; i--) {
                const e = message.message[i];
                u2      = e?.data?.username;
                if (typeof u2 == 'string') break;
            }
        } else {
            u2 = message?.message?.data?.username;
        }

        if (typeof u2 == 'string') u = u2;

        if (HTMLFilter) u.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ {2}/g, '&nbsp; ');

        return u;
    }

    /**
     * 获取发送消息时的日志格式
     * @param {String|Object|Object[]} message 段落格式
     * @param {String} [username] 说话人
     * @returns {String} 日志输出格式
     */
    static getMessageSendLog(message, username = '') {
        username = EchoLiveTools.safeHTML(username);
        if (typeof message != 'string') message = EchoLiveTools.safeHTML(EchoLiveTools.getMessagePlainText(message));
        if (message     === '') message  = `<i>${ $t( 'message_preview.empty_message' ) }</i>`;
        if (username    === '') username = `<i>${ $t( 'message_preview.empty_username' ) }</i>`;

        return `<${ username }> ${ message }`;
    }

    /**
     * 快速格式化代码转换成段落格式
     * @param {String} text 文本
     * @param {Object} [data] 附加数据
     * @param {Object} data.images 图片列表
     * @returns {String|Object|Object[]} 段落格式
     */
    static formattingCodeToMessage(text, data = {}) {
        if (text === '') return '';
        let message = [];
        data        = JSON.parse(JSON.stringify(data));

        const fontSizeValue = [
            'extra-small',
            'small',
            'middle',
            'large',
            'extra-large'
        ];
        let fontSizeFindIndex;

        function msgPush(msg = '', style = undefined, data = undefined, domClass = undefined) {
            msg = msg.replace(/{{{sheep-realms:at}}}/g, '@');
            if (style === undefined) return message.push(msg);
            let output = {
                text: msg
            };
            if (Object.keys(style).length !== 0)            output.style    = style;
            if (domClass !== undefined && domClass !== '')  output.class    = domClass.trim();
            if (data !== undefined)                         output.data     = data;
            return message.push(output);
        }

        let replaced = text;
        replaced = replaced.replace(/\\@/g, '{{{sheep-realms:at}}}');
        replaced = replaced.replace(
            /@(\[#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\]|\{.*?\}|<.*?>|.?)/g,
            '{{{sheep-realms:split}}}@$1{{{sheep-realms:format}}}'
        );

        let arrayMsg = replaced.split('{{{sheep-realms:split}}}');

        for (let i = 0; i < arrayMsg.length; i++) {
            arrayMsg[i] = arrayMsg[i].split('{{{sheep-realms:format}}}');
        }

        let styleCache = {};
        let classCache = '';

        for (let i = 0; i < arrayMsg.length; i++) {
            const e = arrayMsg[i];
            if (e.length < 2) {
                if (e[0] !== '') msgPush(e[0]);
                continue;
            }

            let style       = {};
            let imageKey    = '';
            let imageObj    = {};
            let cls;
            switch (e[0]) {
                case '@b':
                    style.bold = true;
                    break;

                case '@i':
                    style.italic = true;
                    break;

                case '@u':
                    style.underline = true;
                    break;

                case '@s':
                    style.strikethrough = true;
                    break;

                case '@+':
                    style.size = 'large';
                    if (styleCache?.size !== undefined) {
                        fontSizeFindIndex   = fontSizeValue.indexOf(styleCache?.size);
                        fontSizeFindIndex   = Math.min(fontSizeFindIndex + 1, fontSizeValue.length - 1);
                        style.size          = fontSizeValue[fontSizeFindIndex];
                    }
                    break;

                case '@-':
                    style.size = 'small';
                    if (styleCache?.size !== undefined) {
                        fontSizeFindIndex   = fontSizeValue.indexOf(styleCache?.size);
                        fontSizeFindIndex   = Math.max(fontSizeFindIndex - 1, 0);
                        style.size          = fontSizeValue[fontSizeFindIndex];
                    }
                    break;

                case '@^':
                    style.super = true;
                    break;

                case '@_':
                    style.sub = true;
                    break;

                case '@r':
                    styleCache = {};
                    classCache = '';
                    if (e[1] !== '') msgPush(e[1]);
                    continue;
            
                default:
                    if (e[0].search(/^@\[.*\]$/g) !== -1) {
                        style.color = e[0].substring(2, e[0].length - 1);
                        break;
                    } else if (e[0].search(/^@\{.*\}$/g) !== -1) {
                        imageKey = e[0].substring(2, e[0].length - 1);
                        
                        if (imageKey.split(':')[0] === 'sys') {
                            // 插入图片
                            if (imageKey.split(':')[1] === 'img' && data?.images !== undefined) {
                                imageObj = data.images[imageKey.split(':')[2]];
                                delete imageObj?.isAbsolute;
                                delete imageObj?.isPixelated;
                                msgPush(
                                    e[1],
                                    styleCache,
                                    {
                                        image: data.images[imageKey.split(':')[2]]
                                    }
                                );
                            }
                        } else {
                            // 插入表情包
                            msgPush(
                                e[1],
                                styleCache,
                                {
                                    emoji: imageKey
                                }
                            );
                        }
                        continue;
                    } else if (e[0].search(/^@<.*>$/g) !== -1) {
                        cls = e[0].substring(2, e[0].length - 1);
                        if (cls.startsWith(':')) {
                            classCache += `${cls.substring(1)} `;
                        } else {
                            classCache += `echo-text-${cls} `;
                        }
                        break;
                    } else {
                        msgPush(e[0] + e[1]);
                        continue;
                    }
            }
            styleCache = {...styleCache, ...style};

            if (e[1] !== '') {
                style = {...styleCache, ...style};
                msgPush(e[1], style, undefined, classCache);
            }
        }

        if (message.length === 1) return message[0];
        if (message.length === 0) return '';
        return message;
    }

    /**
     * 获取 URL 地址参数
     * @param {String} name 参数名称
     * @returns {String|null} 参数值
     */
    static getUrlParam(name) {
        let urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    }

    /**
     * 获取易读的文件大小信息
     * @param {Number} bytes Byte
     * @returns {String} 易读的文件大小信息
     */
    static formatFileSize(bytes) {
        if (bytes === 0) return '0 B';
    
        const k     = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
        const i     = Math.floor(Math.log(bytes) / Math.log(k));
    
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    /**
     * 格式化日期时间
     * @param {String|Number} value 日期时间值
     * @param {String} formatKey 格式化键名
     * @returns {String} 格式化后的日期时间
     */
    static formatDate(value = undefined, formatKey = 'date_time_common') {
        let data = EchoLiveTools.formatDateToObject(value);
        
        return $t('localization.' + formatKey, data);
    }

    /**
     * 格式化日期时间为 Object
     * @param {String|Number} value 日期时间值
     * @returns  {Object} 日期时间数据
     */
    static formatDateToObject(value = undefined) {
        let date = value !== undefined ? new Date(value) : new Date();
        const padZero = (num, pad = 2) => num.toString().padStart(pad, '0');
    
        const y = date.getFullYear();
        const M = date.getMonth() + 1;
        const d = date.getDate();
        const h = date.getHours();
        const m = date.getMinutes();
        const s = date.getSeconds();
        const ms = date.getMilliseconds();
        const utcz = date.getTimezoneOffset() / 60;
        const utc = utcz < 0 ? utcz * -1 : utcz;
        const h12 = (h % 12) || 12;
        let utcs = '';
        if (utc !== 0) {
            utcs = ( utc > 0 ? '+' : '-' ) + utc
        }
    
        return {
            y: y,
            M: M,
            d: d,
            h: h,
            h12: h12,
            m: m,
            s: s,
            ms: ms,
            MM: padZero(M),
            dd: padZero(d),
            hh: padZero(h),
            hh12: padZero(h12),
            mm: padZero(m),
            ss: padZero(s),
            mms: padZero(ms, 3),
            utc: utc,
            utcs: utcs,
            isAM: h < 12,
            isPM: h >= 12,
            AMorPM: h < 12 ? 'am' : 'pm'
        };
    }
    
    /**
     * 格式化秒级时间
     * @param {Number} seconds 秒数
     * @returns {{ d: Number, h: Number, m: Number, s: Number }}
     */
    static formatDuration(seconds) {
        const total = Math.max(0, Math.floor(seconds));

        const d = Math.floor(total / 86400);
        const h = Math.floor((total % 86400) / 3600);
        const m = Math.floor((total % 3600) / 60);
        const s = total % 60;

        return { d, h, m, s };
    }

    /**
     * 安全输出 HTML
     * @param {String} text 文本
     * @param {Boolean} [inAttribute] 在属性值中
     * @returns {String} 过滤后的文本
     */
    static safeHTML(text, inAttribute = false, option = {}) {
        const { amp = true } = option
        if (typeof text != 'string') return text;
        let txt = text;
        if (amp) txt = txt.replace(/&/g, '&amp;');
        txt = text
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        if (inAttribute) txt = txt.replace(/"/g, '&quot;');
        return txt;
    }

    /**
     * 清理不必要的 HTML 标签
     * @param {String} text 文本
     * @returns {String} 过滤后的文本
     */
    static sanitizeHTML(text) {
        return text.replace(/<\/?[^>]*>/g, (tag) => {
            // 匹配合法的 HTML 标签
            const match = tag.match(/^<\/?(span|br|a)([^>]*)>/i);
            if (match) {
                const tagName = match[1].toLowerCase();
                const isClosingTag = tag.startsWith('</');
    
                // 处理 span 标签，仅保留 lang 属性
                if (tagName === 'span') {
                    if (isClosingTag) return `</${tagName}>`;
                    const langAttr = match[2]?.match(/lang\s*=\s*(['"])[a-z\-]+?\1/i);
                    return `<${tagName}${langAttr ? ' ' + langAttr[0] : ''}>`;
                }
    
                // 处理 a 标签，保留 href 属性并添加 target="_blank"
                if (tagName === 'a') {
                    if (isClosingTag) return `</${tagName}>`;
                    const hrefAttr = match[2]?.match(/href\s*=\s*(['"])[^'"]*?\1/i);
                    return `<${tagName}${hrefAttr ? ' ' + hrefAttr[0] : ''} target="_blank" referrerpolicy="no-referrer">`;
                }
    
                // br 标签直接返回（没有属性）
                return `<${tagName}>`;
            }
    
            // 其他非法标签转义尖括号
            return tag
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');
        });
    }

    /**
     * 使用 ViewTransition API 更新视图
     * @param {Function} action 过程
     */
    static updateView(action = function() {}) {
        if (!document.startViewTransition) {
            action();
            return;
        }
        document.startViewTransition(() => action());
    }

    /**
     * 根据字符串生成匹配字符串内任意字符的正则表达式
     * @param {String} str 字符串
     * @returns {RegExp} 正则表达式
     */
    static generateCharRegex(str) {
        str = str.replace(/\s/gm, '');
        const escapedStr    = str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regexStr      = '[' + escapedStr + ']';
        return new RegExp(regexStr, 'g');
    }

    /**
     * 生成 driver.js 引导数据
     * @param {Object} data 附加数据
     * @param {Object[]} steps 步骤数据
     * @returns {Object} 引导数据
     */
    static generateDriverData(data = {}, steps = []) {
        return {
            animate:        !config.accessibility.animation_disable,
            showProgress:   true,
            progressText:   $t('help.popover.progress'),
            nextBtnText:    $t('help.popover.next'),
            prevBtnText:    $t('help.popover.prev'),
            doneBtnText:    $t('help.popover.done'),
            showButtons:    [
                'next',
                'close'
            ],
            ...data,
            steps:          steps
        }
    }

    /**
     * 生成 driver.js 引导步骤
     * @param {String} key 翻译键
     * @param {Number} step 总步骤数
     * @param {Object[]} elementData 目标元素数据
     * @param {Object[]} popoverData 附加数据
     * @returns {Object[]} 步骤数据
     */
    static generateDriverSteps(key = '', step = 1, elementData = [], popoverData = []) {
        let steps = [];
        for (let i = 1; i <= step; i++) {
            steps.push({
                element: elementData[i] ? elementData[i] : undefined,
                popover: {
                    title:          $t(`help.step.${key}.s${i}.title`),
                    description:    $t(`help.step.${key}.s${i}.description`),
                    side:           'bottom',
                    align:          'start',
                    ...popoverData[i]
                }
            });
        }
        return steps;
    }

    /**
     * 定义对象只读属性
     * @param {Object} obj 目标对象
     * @param {Object} data 属性数据
     */
    static defineObjectPropertyReadOnly(obj, data = {}) {
        for (const key in data) {
            if (Object.hasOwnProperty.call(data, key)) {
                const e = data[key];
                Object.defineProperty(obj, key, {
                    value:      e,
                    writable:   false
                });
            }
        }
    }

    /**
     * 替换字符串占位符
     * @param {String} str 源字符串
     * @param {Object} data 变量集
     * @param {'single'|'double'|'triple'} [type] 替换类型
     * @returns {String} 替换后的字符串
     */
    static replacePlaceholders(str, data, type = 'single') {
        const regex = {
            single: /\{(.*?)\}/g,
            double: /\{\{(.*?)\}\}/g,
            triple: /\{\{\{(.*?)\}\}\}/g
        };
        if (regex[type] === undefined) return str;
        return str.replace(regex[type], (match, content) => {
            let [key, defaultValue] = content.split('|').map(part => part.trim());
            if (data.hasOwnProperty(key) && (typeof data[key] === 'string' || typeof data[key] === 'number')) return data[key];
            if (defaultValue) return defaultValue;
            return match;
        });
    }

    static clearRootDOMUserCustom() {
        let $root = $('html');
        $.each($root[0].attributes, function () {
            if (this.name.startsWith('user-custom-')) {
            $root.removeAttr(this.name);
            }
        });
    }

    static setRootDOMUserCustom(attributes = {}) {
        EchoLiveTools.clearRootDOMUserCustom();

        if (typeof attributes !== 'object' && Object.keys(attributes).length === 0) return;
        for (const key in attributes) {
            if (Object.hasOwnProperty.call(attributes, key)) {
                const value = attributes[key];
                try {
                    $('html').attr('user-custom-' + key, value);
                } catch (error) {
                    // if (error.name === 'InvalidCharacterError') {}
                }
            }
        }
    }

    /**
     * 自动滚动控制
     * @param {String|HTMLElement|JQuery} target - 容器选择器或元素
     * @param {(isAtBottom: Boolean, done: Function) => void} callback
     * @param {Number} [threshold=10] - 像素容差
     */
    static withAutoScroll(target, callback, threshold = 10) {
        const $el = $(target);
        if ($el.length === 0) return;

        const el = $el[0];

        const isAtBottom =
            el.scrollTop + el.clientHeight >= el.scrollHeight - threshold;

        const done = isAtBottom
            ? function () {
                requestAnimationFrame(() => {
                    el.scrollTop = el.scrollHeight;
                });
            }
            : function () {};

        callback(isAtBottom, done);
    }

    /**
     * 更新历史记录数组
     * @param {Array<Object>} list 数组
     * @param {string} key 用于比较的键名
     * @param {Object} item 要插入或更新的对象
     * @param {number} [maxLength] 最大长度
     * @returns {Array<Object>} 更新后的数组
     */
    static updateHistoryArray(list, key, item, maxLength) {
        if (!Array.isArray(list)) {
            throw new TypeError("list 必须是数组");
        }

        const value = item?.[key];
        if (value === undefined) {
            throw new Error(`item 中不存在键: ${key}`);
        }

        const index = list.findIndex(v => v?.[key] === value);

        if (index !== -1) {
            const [existing] = list.splice(index, 1);
            list.unshift(existing);
        } else {
            list.unshift(item);
        }

        if (typeof maxLength === "number" && maxLength >= 0) {
            if (list.length > maxLength) {
                list.length = maxLength;
            }
        }

        return list;
    }

    /**
     * 计算对比度是否符合 WCAG 标准
     * @param {String} color1 背景色（HEX）
     * @param {String} color2 前景色（HEX）
     * @returns {Object} 测试结果
     */
    static calculateContrastRatio(color1 = undefined, color2 = undefined) {
        if (typeof color2 !== 'string') return;
        if (typeof color1 !== 'string') return;

        let rgb1 = hexToRgb(color1);
        let rgb2 = hexToRgb(color2);
        rgb1.a = 1;

        if (rgb2?.a != undefined && rgb2?.a < 1) rgb2 = blendColors(rgb1, rgb2);

        // 辅助函数：Alpha 混合
        function blendColors(backgroundColor, foregroundColor) {
            const blendAlpha = (1 - foregroundColor.a) * backgroundColor.a;
            const resultAlpha = foregroundColor.a + blendAlpha;
        
            const resultColor = {
                r: Math.round((foregroundColor.r * foregroundColor.a + backgroundColor.r * blendAlpha) / resultAlpha),
                g: Math.round((foregroundColor.g * foregroundColor.a + backgroundColor.g * blendAlpha) / resultAlpha),
                b: Math.round((foregroundColor.b * foregroundColor.a + backgroundColor.b * blendAlpha) / resultAlpha),
            };
        
            return resultColor;
        }

        // 辅助函数：将十六进制颜色转换为 RGB
        function hexToRgb(hexColor) {
            // 移除可能包含的 # 符号
            hexColor = hexColor.replace(/^#/, '');
        
            // 长度转换
            if (hexColor.length === 3 || hexColor.length === 4) {
                hexColor = hexColor
                    .split('')
                    .map(char => char.repeat(2))
                    .join('');
            }
        
            // 提取颜色通道的值
            const r = parseInt(hexColor.substring(0, 2), 16);
            const g = parseInt(hexColor.substring(2, 4), 16);
            const b = parseInt(hexColor.substring(4, 6), 16);
        
            // 检查是否有 alpha 通道
            if (hexColor.length === 8) {
                const a = parseInt(hexColor.substring(6, 8), 16) / 255;
                return { r, g, b, a };
            } else {
                return { r, g, b };
            }
        }

        // 辅助函数：计算相对亮度
        function calculateRelativeLuminance(color) {
            const gammaCorrect = (value) => {
                value = value / 255;
                return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
            };
            return 0.2126 * gammaCorrect(color.r) + 0.7152 * gammaCorrect(color.g) + 0.0722 * gammaCorrect(color.b);
        }

        // 辅助函数：计算对比度
        function calculateContrast(color1, color2) {
            const luminance1 = calculateRelativeLuminance(color1);
            const luminance2 = calculateRelativeLuminance(color2);
            const lighter = Math.max(luminance1, luminance2);
            const darker = Math.min(luminance1, luminance2);
            return (lighter + 0.05) / (darker + 0.05);
        }

        // 辅助函数：检查是否符合标准
        function checkContrastStandard(contrastRatio, standard) {
            return contrastRatio >= standard;
        }

        // 计算对比度
        const contrastRatio = calculateContrast(rgb1, rgb2);

        // 返回结果
        return {
            contrastRatio: contrastRatio,
            meetsAA: checkContrastStandard(contrastRatio, 4.5),
            meetsAAA: checkContrastStandard(contrastRatio, 7)
        };
    }

    /**
     * 分析颜色属性
     * @param {String} hex 待分析颜色
     * @param {String} backgroundColor 背景色
     * @returns {Object} 分析结果
     */
    static analyzeColor(hex, backgroundColor = 'FFFFFF') {
        // 规范化 HEX
        function normalizeHex(hex) {
            hex = String(hex).replace(/^#/, '');

            if (/^[0-9a-fA-F]{3,4}$/.test(hex)) hex = hex.replace(/./g, c => c + c);

            if (!/^(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(hex)) {
                throw new TypeError('Invalid HEX color');
            }

            return hex;
        }

        hex = normalizeHex(hex);
        backgroundColor = normalizeHex(backgroundColor);

        // 解析颜色
        function parseRGB(hex) {
            const value = parseInt(hex.slice(0, 6), 16);

            return {
                r: (value >> 16) & 255,
                g: (value >> 8) & 255,
                b: value & 255
            };
        }

        const rgb = parseRGB(hex);
        const bgRGB = parseRGB(backgroundColor);

        // Alpha -> 百分比
        const alpha = hex.length === 8
            ? Number((parseInt(hex.slice(6, 8), 16) / 255 * 100).toFixed(2))
            : 100;

        // Alpha 混合
        const a = alpha / 100;

        const mixedRGB = {
            r: Math.round(rgb.r * a + bgRGB.r * (1 - a)),
            g: Math.round(rgb.g * a + bgRGB.g * (1 - a)),
            b: Math.round(rgb.b * a + bgRGB.b * (1 - a))
        };

        const mixedColor = '#' +
            Object.values(mixedRGB)
                .map(c => c.toString(16).padStart(2, '0'))
                .join('');

        // RGB -> HSL（使用原始前景色）
        const r = rgb.r / 255;
        const g = rgb.g / 255;
        const b = rgb.b / 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const delta = max - min;

        const l = (max + min) / 2;

        let h = 0;
        let s = 0;

        if (delta !== 0) {
            s = delta / (1 - Math.abs(2 * l - 1));

            switch (max) {
                case r:
                    h = 60 * (((g - b) / delta) % 6);
                    break;
                case g:
                    h = 60 * ((b - r) / delta + 2);
                    break;
                case b:
                    h = 60 * ((r - g) / delta + 4);
                    break;
            }

            if (h < 0) h += 360;
        }

        // 计算原始前景色的感知亮度
        function linearize(c) {
            return c <= 0.04045
                ? c / 12.92
                : ((c + 0.055) / 1.055) ** 2.4;
        }

        const luminance =
            0.2126 * linearize(r) +
            0.7152 * linearize(g) +
            0.0722 * linearize(b);

        // 颜色分类
        let color;

        if (s < 0.12) {
            color = l < 0.12 ? 'black'
                : l > 0.9 ? 'white'
                : 'gray';
        } else if (h < 15 || h >= 345) {
            color = 'red';
        } else if (h < 45) {
            color = 'orange';
        } else if (h < 70) {
            color = 'yellow';
        } else if (h < 165) {
            color = 'green';
        } else if (h < 255) {
            color = 'blue';
        } else if (h < 290) {
            color = 'violet';
        } else {
            color = 'pink';
        }

        // 亮度分类（保持原有规则）
        let brightness;

        if (luminance < 0.015) {
            brightness = 'black';
        } else if (luminance < 0.18) {
            brightness = 'dark';
        } else if (luminance < 0.5) {
            brightness = 'middle';
        } else if (luminance < 0.85) {
            brightness = 'light';
        } else {
            brightness = 'white';
        }

        // 使用 WCAG 对比度函数判断前景图标颜色
        const contrastWhite = EchoLiveTools.calculateContrastRatio(mixedColor, '#FFFFFF').contrastRatio;
        const contrastBlack = EchoLiveTools.calculateContrastRatio(mixedColor, '#000000').contrastRatio;

        const color_theme = contrastWhite > contrastBlack
            ? 'light'
            : 'dark';

        return {
            color,
            brightness,
            alpha,
            color_theme
        };
    }

    /**
     * 匹配色彩编码规则集
     * @param {Object[]} rules 规则集
     * @param {Object} colorData 颜色属性
     * @returns {Object} 载荷
     */
    static findColorIdentificationRule(rules, colorData) {
        let matchedRule = null;
        let maxConditions = 0;

        for (const rule of rules) {
            const { condition, payload } = rule;

            let conditions = 0;
            let matched = true;

            // 检查颜色类型
            if (condition.color !== undefined) {
                conditions++;

                const values = Array.isArray(condition.color)
                    ? condition.color
                    : [condition.color];

                if (!values.includes(colorData.color)) {
                    matched = false;
                }
            }

            // 检查亮度
            if (condition.brightness !== undefined) {
                conditions++;

                const values = Array.isArray(condition.brightness)
                    ? condition.brightness
                    : [condition.brightness];

                if (!values.includes(colorData.brightness)) {
                    matched = false;
                }
            }

            // 检查不透明度
            if (condition.alpha !== undefined) {
                conditions++;

                if (Array.isArray(condition.alpha)) {
                    const min = condition.alpha[0];
                    const max = condition.alpha[1] ?? min;

                    if (
                        typeof min !== 'number' ||
                        typeof max !== 'number' ||
                        colorData.alpha < min ||
                        colorData.alpha > max
                    ) {
                        matched = false;
                    }
                } else if (colorData.alpha !== condition.alpha) {
                    matched = false;
                }
            }

            // 更新命中规则
            if (matched && conditions >= maxConditions) {
                matchedRule = payload;
                maxConditions = conditions;
            }
        }

        return matchedRule;
    }
}