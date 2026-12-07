/* ============================================================
 * Echo-Live
 * Github: https://github.com/sheep-realms/Echo-Live
 * License: GNU General Public License 3.0
 * ============================================================
 */


// 警告：这是一坨屎山

// 为了防止再出现逆天的建立在bug上运行的程序加入了严格模式
"use strict";

let sysNotice;

let unknownErrorListenerDown = false;
window.addEventListener("error", (e) => {
    if (unknownErrorListenerDown) return;
    sysNotice.sendTHasTitle('notice.unknown_error', {}, 'fatal');
    unknownErrorListenerDown = true;
    setTimeout(() => {
        unknownErrorListenerDown = false;
    }, 10000)
});

let localStorageManager;
let statisticManager;
let sessionMaxMetric;

let uniWindow;

let textList = [
    {text: ''}
];

let history = [];
let historyMinimum = 0;
let historyClearConfirm = false;

let selectedImageData = [];
let selectedImageDataBottomIndex = -1;

let hasError = false;

let logScrollButInvisible = false;

let initDevicePixelRatio = window.devicePixelRatio;
let devicePixelRatioChanged = 0;
let inOBS = false;

let lastMessageSentAt = 0;
let lastTyping = -100000;

if (!config.editor.function.tabpage_config_enable) $('#tabpage-nav-config').addClass('hide');
if (!config.editor.function.tabpage_output_enable) $('#tabpage-nav-output').addClass('hide');

if (!config.echolive.image.allow_data_url_and_relative_url) {
    $('#popups-image-nav .tabpage-nav-item[data-pageid="file"]').addClass('hide');
    $('#popups-image-nav .tabpage-nav-item[data-pageid="url"]').click();
    $('#popups-image-images-list').addClass('disable-not-absolute');
}



let commander;
let logMessager;
let commanderFnMode = false;

let elb;

// 编辑器控制器
let shortcutManager
let editorControllerHandler = {};
let editorControllerHandlerAlt = {};

// 彩蛋
let clientTargetButNoClient = false;

$(document).ready(function() {
    setDefaultValue('#config-output-before', config.editor.form.output_before);
    setDefaultValue('#config-output-after', config.editor.form.output_after);
    setDefaultValue('#ptext-ipt-quote-before', config.editor.form.quote_before);
    setDefaultValue('#ptext-ipt-quote-after', config.editor.form.quote_after);
    $('#ptext-character, #rtext-character').val(config.editor.form.username);
    setCheckboxDefaultValue('#config-output-use-before', config.editor.form.ontput_before_enable);
    setCheckboxDefaultValue('#config-output-use-after', config.editor.form.ontput_after_enable);

    sysNotice = new SystemNotice();
    uniWindow = new UniverseWindow();

    localStorageManager = new LocalStorageManager();
    statisticManager = new StatisticManager(localStorageManager);
    sessionMaxMetric = new SessionMaxMetric(statisticManager);
    statisticManager.addStatsItemValue('editor.overview.session_created_count');
    statisticManager.setStatsItemTime('editor.overview.last_session_created');
    statisticManager.on('exportStatistic', commitStatistic);

    logMessager = new Messager();
    logMessager.on('message', function(message, type = 'info', isInput = false) {
        editorLog('[Commander] ' + ( isInput ? '&lt; ' : '&gt; ' ) + EchoLiveTools.safeHTML(message), type);
    });

    commander = new Commander();
    commander.link.localStorageManager = localStorageManager;
    commander.link.messager = logMessager;
    commander.link.systemNotice = sysNotice;
    commander.link.window = uniWindow;


    // 编辑器控制器

    shortcutManager = new ShortcutManager();

    shortcutManager.registerView('echolive:editor', {
        submitKey: {
            swap: config.accessibility.send_on_enter,
            handler: () => {
                if (!config.echolive.broadcast.enable) return;
                $('#ptext-btn-send').click();
                effectClick('#ptext-btn-send');
                if (editorInFullscreen && !config.accessibility.animation_disable) {
                    $('.webscreen-message-sent-effect').addClass('show');
                }
            }
        },
        shortcuts: getEditorControllerShortcuts()
    });

    shortcutManager.bindElement('#ptext-content', 'echolive:editor');

    shortcutManager.registerView('echolive:output_textarea', {
        submitKey: {
            swap: config.accessibility.send_on_enter,
            handler: () => {
                $('#output-btn-send').click();
                effectClick('#output-btn-send');
            }
        }
    });

    shortcutManager.bindElement('#output-content', 'echolive:output_textarea');

    checkboxEvent = {
        "ptext-chk-use-formatting-code": ptextChkUseFormattingCodeChange
    };

    translator.ready(() => {
        echoLiveEditor.emojiHako = new EmojiHako();

        $('#ptext-editor .editor-bottom-bar .length').text($t('editor.form.text_length', { n: 0 }));

        $('.tabpage-panel[data-pageid="ptext"] .editor-controller').append(
            EditorForm.editorController(
                'ptext-content',
                echoLiveSystem.registry.getRegistryArray('editor_controller')
            )
        );

        popupsCreate(Popups.palettePopups(echoLiveEditor.getPalettes(), {
            colorIdentificationRules
        }), '#popups-palette');
        $('#popups-palette .palette-page').eq(0).removeClass('hide');
        if (config.editor.color_picker.contrast_enable) $('#popups-palette').addClass('color-contrast-enable');
        $('#popups-palette .popups-palette-color-contrast .diff-dashboard').css('--bg-color', config.editor.color_picker.contrast_background_color)
        paletteColorContrastCheck('#000000');

        popupsCreate(Popups.emojiPopups(echoLiveEditor.getEmoji()), '#popups-emoji');
        $('#popups-emoji .emoji-page').eq(0).removeClass('hide');

        popupsCreate(Popups.imagePopups(), '#popups-image');

        loadPaletteHistory();

        try {
            // localStorageManager.getCache('editor_images').then(value => {
            //     selectedImageData = value;
            //     if (!Array.isArray(selectedImageData)) selectedImageData = [];
            //     $('#popups-image-images-list').html(Popups.imagesContent(selectedImageData));
            // });
            selectedImageData = localStorageManager.getItem('images_cache');
            if (!Array.isArray(selectedImageData)) selectedImageData = [];
            $('#popups-image-images-list').html(Popups.imagesContent(selectedImageData));
        } catch (_) {
            
        }

        if (config.echo.print_speed !== 30) {
            $('.echo-editor-form-input-tip').text($t('editor.form.description.print_speed_custom', { value: config.echo.print_speed }));
        }

        if (config.echolive.broadcast.enable) {
            $('#ptext-btn-submit').addClass('fh-ghost');
            $('#ptext-btn-send, #output-btn-send, #checkbox-sent-clear').removeClass('hide');
            $('#ptext-content, #output-content').attr(
                'title',
                $t(
                    config.accessibility.send_on_enter
                        ? 'editor.tip.hot_key_textarea_quick_send_on_enter'
                        : 'editor.tip.hot_key_textarea_quick_send'
                )
            );

            if (config.editor.function.client_state_panel_enable) {
                $('.echo-live-client-state').removeClass('hide');
            }

            if (config.editor.function.client_state_panel_enable || config.advanced.editor.forced_display_split_message) {
                $('#collapse-split-message').removeClass('hide');
            }

            $('.echo-live-client-state-content').html(EditorClientState.statePanel([]));

            elb = new EchoLiveBroadcastServer(config.echolive.broadcast.channel, config);
            elb.on('clientsChange', clientsChange);
            elb.on('message', getMessage);
            elb.on('error', getError);
            elb.on('noClient', noClient);
            elb.on('nameDuplicate', nameDuplicate);
            elb.on('websocketConnectOpen', websocketConnectOpen);
            elb.on('websocketConnectClose', websocketConnectClose);
            elb.on('websocketConnectError', websocketConnectError);
            elb.on('websocketMessageError', websocketMessageError);

            commander.link.broadcast = elb;

            checkNowDate();
            editorLogT('editor.log.broadcast_launch.done', { channel: config.echolive.broadcast.channel });
            editorLog('User Agent: ' + navigator.userAgent, 'dbug');

            if (config.editor.websocket.enable) {
                editorLogT('editor.log.broadcast_launch.user_agent_check_websocket', {}, 'done');
            } else if (navigator.userAgent.toLowerCase().search(/ obs\//) !== -1) {
                editorLogT('editor.log.broadcast_launch.user_agent_check', {}, 'done');
                inOBS = true;
            } else {
                editorLogT('editor.log.broadcast_launch.user_agent_error', {}, 'tips');
            }
        } else {
            checkNowDate();
            editorLogT('editor.log.broadcast_launch.disable');
        }

        if (window?.documentPictureInPicture === undefined) {
            $('#ptext-box-open-document-pip').text($t('pip.not_support'));
        } else if (EchoLiveTools.getUrlParam('pip') !== null) {
            $('#ptext-box-open-document-pip').text($t('pip.in_pip'));
        } else {
            $('#ptext-btn-open-document-pip').prop('disabled', false);
        }
    });

    loadEditorFormStorage();
});

window.addEventListener("beforeunload", () => {
    localStorageManager.setItem('editor_form_storage', {
        plan_text: {
            character: $('#ptext-character').val().substring(0, 128),
            content: $('#ptext-content').val().substring(0, 512),
            use_formatting_code: $('#ptext-chk-use-formatting-code').val(),
            startup_parameter: $('#ptext-chk-more').val(),
            print_speed: $('#ptext-ipt-print-speed').val(),
            quote: $('#ptext-chk-quote').val(),
            quote_before: $('#ptext-ipt-quote-before').val().substring(0, 128),
            quote_after: $('#ptext-ipt-quote-after').val().substring(0, 128),
            split_message: $('#ptext-chk-split-message').val(),
            sent_clear: $('#ptext-chk-sent-clear').val(),
            sent_clear_content: $('#ptext-sent-clear-content').val().substring(0, 512)
        }
    });
});

function loadEditorFormStorage() {
    const editorFormStorage = localStorageManager.getItem('editor_form_storage');
    if (typeof editorFormStorage !== 'object') return;

    const input = [
        ['character',           'ptext-character'],
        ['content',             'ptext-content'],
        ['print_speed',         'ptext-ipt-print-speed'],
        ['quote_before',        'ptext-ipt-quote-before'],
        ['quote_after',         'ptext-ipt-quote-after'],
        ['sent_clear_content',  'ptext-sent-clear-content']
    ]
    const checkbox = [
        ['use_formatting_code', 'ptext-chk-use-formatting-code'],
        ['startup_parameter',   'ptext-chk-more'],
        ['quote',               'ptext-chk-quote'],
        ['split_message',       'ptext-chk-split-message'],
        ['sent_clear',          'ptext-chk-sent-clear']
    ];

    input.forEach(e => {
        const value = editorFormStorage?.plan_text[e[0]];
        if (value !== undefined) $('#' + e[1]).val(value);
    });

    checkbox.forEach(e => {
        const value = editorFormStorage?.plan_text[e[0]];
        if (value == 1) {
            $('#' + e[1]).parents('.checkbox').eq(0).trigger('click');
        }
    });

    if (editorFormStorage?.plan_text?.split_message == 1) {
        $('#collapse-split-message').removeClass('hide');
    }
}


function sendMessageData(data) {
    elb.sendData(data);
    statisticManager.setStatsItemTime('editor.message.last_sent');
    statisticManager.addStatsItemValue('editor.message.sent_count');
    sessionMaxMetric.addValue('editor.message.session.sent_max_count');

    let charsTotal = 0;
    let messageStr = '';
    data.messages.forEach(e => {
        messageStr += EchoLiveTools.getMessagePlainText(e.message);
    });
    charsTotal += [...messageStr].length;

    statisticManager.addStatsItemValue('editor.message.sent_character_total', charsTotal);
    sessionMaxMetric.addValue('editor.message.session.sent_character_max_total', charsTotal);
    statisticManager.updateStatsItemMaxValue('editor.message.sent_max_length', charsTotal);
    statisticManager.addStatsItemValue('editor.message.used_exclamation_mark_total', countExclamationMarks(messageStr));
    statisticManager.addStatsItemValue('editor.message.used_question_mark_total', countQuestionMarks(messageStr));
}

/**
 * 统计字符串中的感叹号数量
 * @param {string} text
 * @returns {number}
 */
function countExclamationMarks(text) {
    const exclamationRegex = /[!\u00A1\uFF01\u203C\u2049\u2757]/gu;
    return (text.match(exclamationRegex) || []).length;
}

/**
 * 统计字符串中的问号数量
 * @param {string} text
 * @returns {number}
 */
function countQuestionMarks(text) {
    const questionRegex = /[\?\u00BF\uFF1F\u203D\u2753]/gu;
    return (text.match(questionRegex) || []).length;
}


let logMsgMark = 0;

function editorLog(message = '', type = 'info') {
    EchoLiveTools.withAutoScroll('#editor-log', (_, done) => {
        $('#editor-log').append(`<div class="log-item log-type-${type}" ${type === 'dbug' ? 'aria-hidden="true"' : ''}><span class="time" aria-hidden="true">${EchoLiveTools.formatDate(undefined, 'date_time_common')}</span> <span class="type" aria-label="${ $t('editor.log.accessibility.type.' + type) }">[${type.toUpperCase()}]</span> <span class="message" ${type === 'erro' || type === 'warn' ? ' role="alert"' : ''}>${message}</span></div>`);
        // $('#editor-log').scrollTop(4503599627370496);
        done();
    });

    if ($('#tabpage-nav-log[aria-selected="true"]').length <= 0) {
        logScrollButInvisible = true;
    }

    // 防止日志过多
    let $logitems = $('#editor-log .log-item');
    if (config.editor.function.log_line_maximum >= 0 && $logitems.length > config.editor.function.log_line_maximum) {
        $(`#editor-log .log-item:lt(${$logitems.length - config.editor.function.log_line_maximum})`).remove();
    }

    // 通知重要消息
    if ((type === 'warn' || type === 'erro') && $('#tabpage-nav-log').attr('aria-selected') == 'false') {
        logMsgMark++;
        $('#log-message-mark').text(logMsgMark);
        $('#log-message-mark').removeClass('hide');
    }
}

function editorLogT(key, data = {}, type = 'info') {
    let msg = $t(key, data);
    editorLog(msg, type);
}

$('#tabpage-nav-log').click(function() {
    if (logScrollButInvisible) {
        logScrollButInvisible = false;
        setTimeout(function() {
            $('#editor-log').scrollTop(4503599627370496);
        }, 20);
    }
});

$('#tabpage-nav-log').click(function() {
    logMsgMark = 0;
    $('#log-message-mark').addClass('hide');
});

function clientsChange(e) {
    $('.echo-live-client-state-content').html(EditorClientState.statePanel(e));
}

function getMessage(data) {
    switch (data.action) {
        case 'message_data':
            let messageDataText = EchoLiveTools.getMessageSendLog(data.data.messages[0].message, data.data.username);
            let messageDataTextArray = [...messageDataText];
            if (messageDataTextArray.length > 128) {
                messageDataText = messageDataTextArray.splice(0, 128).join('');
                messageDataText += '...'
            }
            editorLogT('editor.log.broadcast.message_data_third', {
                message: messageDataText
            });
            break;
            
        case 'hello':
            if (data.target === undefined || data.target === elb.uuid) {
                let helloMsg1 = data.data.hidden ? '_hidden' : '';
                let helloMsg2 = data.target === elb.uuid ? '_reply' : '';
                editorLogT(
                    'editor.log.broadcast.hello' + helloMsg2 + helloMsg1,
                    {
                        client: $t('broadcast.client.type.' + data.from?.type),
                        name: data.from?.name
                    }
                );
            } else if (data.target === '@__server') {
                editorLogT(
                    'editor.log.broadcast.hello_to_server',
                    {
                        client: $t('broadcast.client.type.' + data.from?.type),
                        name: data.from?.name
                    }
                );
            }
            break;

        case 'ping':
            if (data.from.name !== data.from.uuid) {
                editorLogT(
                    'editor.log.broadcast.ping_server_custom_name',
                    {
                        name: data.from.name,
                        uuid: data.from.uuid,
                    }
                );
            } else {
                editorLogT(
                    'editor.log.broadcast.ping_server',
                    {
                        name: data.from.name
                    }
                );
            }
            break;

        case 'echo_next':
        case 'websocket_close':
            editorLogT('editor.log.broadcast.' + data.action);
            break;

        case 'close':
        case 'page_hidden':
        case 'page_visible':
            editorLogT(
                'editor.log.broadcast.' + data.action,
                {
                    client: $t('broadcast.client.type.' + data.from?.type),
                    name: data.from?.name
                }
            );
            break;

        case 'set_theme_style_url':
            editorLogT(
                'editor.log.broadcast.set_theme_style_url',
                {
                    url: data.data.url
                }
            );
            break;

        case 'set_theme':
            editorLogT(
                    'editor.log.broadcast.set_theme',
                    {
                        name: data.data.name
                    }
            );
            break;

        case 'error_unknown':
            editorLogT(
                'editor.log.error.unknown_error_in_client',
                {
                    client: $t('broadcast.client.type.' + data.from.type),
                    msg: data.data.message.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/ {2}/g, '&nbsp; ').replace(/\n/g, '<br>'),
                    source: EchoLiveTools.safeHTML(data.data.source),
                    line: data.data.line,
                    col: data.data.col,
                    name: data.from.name
                },
                'erro'
            );
            if (!hasError) {
                hasError = true;
                editorLogT('editor.log.tip.unknown_error', {}, 'tips');
            }
            break;

        case 'shutdown':
            editorLogT(
                'editor.log.broadcast.shutdown' + (data.data?.reason !== undefined ? '_reason' : ''),
                data.data?.reason !== undefined ? { reason: data.data?.reason } : {}
            );
            break

        default:
            break;
    }
}

function getError(data) {
    switch (data.data.name) {
        case 'websocket_error':
            if (data.data.tryReconnect) {
                editorLogT(
                    'editor.log.error.websocket_error',
                    {
                        client: $t('broadcast.client.type.' + data?.from?.type),
                        url: data.data.url,
                        n: data.data.reconnectCount,
                        name: data.from.name
                    },
                    'erro'
                );
            } else {
                editorLogT(
                    'editor.log.error.websocket_error_retry_failed',
                    {
                        client: $t('broadcast.client.type.' + data?.from?.type),
                        url: data.data.url,
                        name: data.from.name
                    },
                    'erro'
                );
            }
            break;

        case 'websocket_message_error':
            editorLogT(
                'editor.log.error.websocket_message_error',
                {
                    client: $t('broadcast.client.type.live'),
                    name: data.from.name
                },
                'erro'
            );
            break;
    
        default:
            break;
    }
}

function noClient() {
    editorLogT('editor.log.warn.no_client', {}, 'warn');
}

function nameDuplicate(name, uuid) {
    editorLogT('editor.log.error.name_duplicate', { name: name, uuid: uuid}, 'erro');
}

function websocketConnectOpen(data) {
    editorLogT('editor.log.broadcast.editor_websocket_connect_open', data);
}

function websocketConnectClose(data) {
    editorLogT('editor.log.broadcast.editor_websocket_connect_close', data, 'erro');
}

function websocketConnectError(data) {
    let key = 'editor.log.broadcast.editor_websocket_connect_error';
    if (!data.tryReconnect) key = 'editor.log.broadcast.editor_websocket_connect_error_retry_failed';
    editorLogT(key, {
        url: data.url,
        n: data.reconnectCount
    }, 'erro');
}

function websocketMessageError() {
    editorLogT('editor.log.broadcast.editor_websocket_message_error', {}, 'erro');
}

// 纯文本重置
$('#ptext-btn-clear').click(function() {
    $('#ptext-content').val('');
    // $('#ptext-ipt-print-speed').val('30');
    let $sel = $('.tabpage-panel[data-pageid="ptext"] input.reset');
    for (let i = 0; i < $sel.length; i++) {
        $sel.eq(i).val($sel.eq(i).data('default'));
    }
    $('#ptext-content').trigger('input');
    $('#ptext-content').focus();
});

// 富文本重置
$('#rtext-btn-text-clear').click(rtextTextClear);

// 富文本保存段落
$('#rtext-btn-text-save').click(function() {
    let index = $('#editor-text-index-now').val();
    let message = {
        text: $('#rtext-text').val()
    };
    textList[index] = message;
    editorTextListUpdate();  
});

$('#editor-text-list-add').click(function() {
    rtextTextClear();
    let i = textList.push({text: ''});
    editorTextListUpdate();
    $('#editor-text-index-now').val(i - 1);
    $('.editor-text-index-now').text(i);
});

$('#rtext-btn-clear').click(function() {
    $('#rtext-text').val('');
    $('#rtext-style').val('');
    let $sel = $('.tabpage-panel[data-pageid="rtext"] input.reset');
    for (let i = 0; i < $sel.length; i++) {
        $sel.eq(i).val($sel.eq(i).data('default'));
    }
    textList = [
        {text: ''}
    ];
    editorTextListUpdate();
    $('#editor-text-index-now').val(0);
    $('.editor-text-index-now').text(1);
    $('#rtext-text').focus();
});

// 输出清空
$('#output-btn-clear').click(function() {
    $('#output-content').val('');
    $('#output-content').focus();
});

// 纯文本数据整理
function ptextSubmit() {
    let txt = $('#ptext-content').val();
    let username = $('#ptext-character').val();

    function __messagePackage(text) {
        if ($('#ptext-chk-use-formatting-code').val() == 1) {
            text = EchoLiveTools.formattingCodeToMessage(text, {
                images: selectedImageData
            });
            statisticManager.addStatsItemValue('editor.message.used_formatting_code_count');
        }
    
        if ($('#ptext-chk-quote').val() == 1) {
            let before = $('#ptext-ipt-quote-before').val(),
                after  = $('#ptext-ipt-quote-after').val();
    
            if (typeof text == 'string' || typeof text == 'number') {
                text = before + text + after;
            } else {
                if (Array.isArray(text)) {
                    text = [before, ...text, after];
                } else if (typeof text == 'object') {
                    text = [before, text, after];
                } else {
                    throw 'Message Packaging Exception'
                }
            }
            
            statisticManager.addStatsItemValue('editor.message.used_quote_count');
        }

        return text;
    }

    let d;

    if ($('#ptext-chk-split-message').val() == 1) {
        let msgs = [];
        const txt2 = txt.split('\n');
        txt2.forEach(e => {
            const txt3 = __messagePackage(e);
            msgs.push({
                message: txt3
            });
        });
        d = {
            username: username,
            messages: msgs
        }
    } else {
        txt = __messagePackage(txt);
        d = {
            username: username,
            messages: [
                {
                    message: txt
                }
            ]
        }
    }

    if ($('#ptext-chk-more').val() == 1) {
        let printSpeedValue = Number($('#ptext-ipt-print-speed').val());
        if (Number.isNaN(printSpeedValue)) printSpeedValue = config.echo.print_speed;
        if (printSpeedValue < 4) printSpeedValue = config.echo.print_speed;
        d.messages.forEach(e => {
            e.data = {
                ...d.messages[0].data,
                ...{printSpeed: printSpeedValue}
            };
        });
    }

    return d;
}

// 纯文本提交
$('#ptext-btn-submit').click(function() {
    let d = ptextSubmit();

    $('#output-content').val(getOutputBefore() + JSON.stringify(d, null, 4) + getOutputAfter());
    $('#tabpage-nav-output, #tabpage-nav-output-content').click();
    $('#output-content').focus();
    $('#output-content').select();
});

// 纯文本发送
$('#ptext-btn-send, #ptext-btn-send-2').click(function() {
    if (
        $('#ptext-content').val() === ''
        && new Date().getTime() - lastMessageSentAt <= 500
    ) {
        return;
    }

    let d = ptextSubmit();

    lastMessageSentAt = new Date().getTime();
    lastTyping = -100000;

    sendMessageData(d);
    sendHistoryMessage(d);

    let text = EchoLiveTools.getMessageSendLog(d.messages[0].message, d.username);
    let textArray = [...text];
    if (textArray.length > 128) {
        text = textArray.splice(0, 128).join('');
        text += '...'
    }

    editorLogT(
        'editor.log.message.sent',
        {
            msg: text
        }
    );

    if($('#ptext-chk-sent-clear').val() == 1) {
        $('#ptext-content').val('');
        const template = String($('#ptext-sent-clear-content').val() || '');
        const content = template.replace(/{{\|}}/g, '');
        let cursor = template.search('{{|}}');
        if (cursor < 0) cursor = content.length;
        $('#ptext-content').val(content);
        $('#ptext-content').focus();
        $('#ptext-content').get(0).setSelectionRange(cursor, cursor);
    } else {
        $('#ptext-content').focus();
    }

    echoLiveSystem.device.vibrateAuto('success');
});

// 输出页发送
$('#output-btn-send').click(function() {
    let before      = getOutputBefore(),
        after       = getOutputAfter(),
        centent     = $('#output-content').val(),
        beforeCheck = centent.substring(0, before.length) == before,
        afterCheck  = centent.substring(centent.length - after.length, centent.length) == after,
        newCentent  = '';
    
    if (centent.length == 0) {
        editorLogT('editor.log.message.empty', {}, 'erro');
        echoLiveSystem.device.vibrateAuto('error');
        return;
    }

    lastTyping = -100000;
    
    newCentent = centent;

    if (beforeCheck) newCentent = newCentent.substring(before.length)
    if (afterCheck) newCentent = newCentent.substring(0, newCentent.length - after.length);
    

    let msg;

    try {
        msg = JSON.parse(newCentent);
        if (msg?.messages == undefined && msg?.username == undefined) {
            editorLogT('editor.log.message.empty_data', {}, 'erro');
            echoLiveSystem.device.vibrateAuto('error');
            return;
        }
        sendMessageData(msg);
        statisticManager.addStatsItemValue('editor.message.custom_code_sent_count');
        echoLiveSystem.device.vibrateAuto('success');
    } catch (_) {
        if (centent === '/cmd') {
            if ($('#commander-input-panel').hasClass('hide')) {
                $('#commander-input-panel').removeClass('hide');
                $('#commander-input').focus();
            } else {
                $('#commander-input-panel').addClass('hide');
                $('#commander-input').blur();
            }
        } else {
            editorLogT('editor.log.message.illegal', {}, 'erro');
            echoLiveSystem.device.vibrateAuto('error');
        }
        return;
    }

    if (msg.messages == undefined) {
        editorLogT('editor.log.message.empty_messages', {}, 'warn');
        echoLiveSystem.device.vibrateAuto('error');
        return;
    }

    if (!Array.isArray(msg.messages) || msg.messages.length < 1) return;

    if (msg.messages.length > 1) {
        editorLogT('editor.log.message.sent_custom_multi', { msg: EchoLiveTools.getMessageSendLog(msg.messages[0].message, msg.username), n: msg.messages.length });
    } else {
        editorLogT('editor.log.message.sent_custom', { msg: EchoLiveTools.getMessageSendLog(msg.messages[0].message, msg.username) });
    }

    sendHistoryMessage(msg);
});



function ptextChkUseFormattingCodeChange(e) {
    if (e == 1) {
        $('.tabpage-panel[data-pageid="ptext"] .editor-controller').removeClass('disabled');
    } else {
        $('.tabpage-panel[data-pageid="ptext"] .editor-controller').addClass('disabled');
    }
}


function editorTextListUpdate() {
    $('.editor-text-list-content').html(EditorTextList.getList(textList));  
}

function rtextTextClear() {
    $('#rtext-text').val('');
    $('#rtext-style').val('');
    let $sel = $('.tabpage-panel[data-pageid="rtext"] .editor-text-item input.reset');
    for (let i = 0; i < $sel.length; i++) {
        $sel.eq(i).val($sel.eq(i).data('default'));
    }
    $('#rtext-text').focus();
}

function getOutputBefore() {
    let v = $('#config-output-use-before').val();
    if (v == 1) {
        return $('#config-output-before').val();
    } else {
        return '';
    }
}

function getOutputAfter() {
    let v = $('#config-output-use-after').val();
    if (v == 1) {
        return $('#config-output-after').val();
    } else {
        return '';
    }
}




function sendHistoryMessage(data) {
    let username = data.username;
    let message = $t('message_preview.undefined_message');
    if (Array.isArray(data.messages) && data.messages.length > 0) {
        message = EchoLiveTools.getMessagePlainText(data.messages[0].message)
    }
    let time = EchoLiveTools.formatDate();
    if (message == '') message = $t('message_preview.empty_message');
    if (username == undefined || username == '') username = $t('message_preview.empty_username');

    let l = history.push({
        data: data,
        time: time
    });
    $('#history-message-list').prepend(HistoryMessage.item(message, username, time, data.messages.length, l - 1));

    // 防止历史记录过多
    if (config.editor.function.history_maximum >= 0 && history.length > config.editor.function.history_maximum) {
        history.fill(undefined, historyMinimum, history.length - config.editor.function.history_maximum);
        historyMinimum = history.length - config.editor.function.history_maximum;
        $(`#history-message-list .history-message-item:gt(${config.editor.function.history_maximum - 1})`).remove();
    }

    // 防止底部游标过高
    if (config.advanced.editor.history_minimum_breaker_threshold >= 0 && historyMinimum >= config.advanced.editor.history_minimum_breaker_threshold) {
        history = history.splice(historyMinimum);
        let $list = $('#history-message-list .history-message-item');
        for (let i = 0; i < $list.length; i++) {
            const e = $list.eq(i);
            let di = e.find('button').data('index');
            e.find('button').data('index', di - historyMinimum);
        }
        historyMinimum = 0;
    }
}


// 编辑器控制器点击
$(document).on('click', '.editor-format-btn', function(e) {
    const value = $(this).data('value');
    if (e.altKey && typeof editorControllerHandlerAlt[value] === 'function') return editorControllerHandlerAlt[value]();
    return editorControllerHandler[value]?.();
});

// 拾色器色块点击
$(document).on('click', '#popups-palette .color-box:not(.color-box-custom-class)', function(e) {
    const value = $(this).data('value');
    const metaName = $(this).data('meta-name');
    insertTextAtCursorForObject({
        id: 'ptext-content',
        text: `@[${ value }]`,
        text2: '@r',
        setFocus: !e.shiftKey
    });
    paletteColosClickAfter(e, value, metaName);
});

$(document).on('click', '#popups-palette .color-box-custom-class', function(e) {
    const value = $(this).data('value');
    const metaName = $(this).data('meta-name');
    insertTextAtCursorForObject({
        id: 'ptext-content',
        text: `@<${ value }>`,
        text2: '@r',
        setFocus: !e.shiftKey
    });
    paletteColosClickAfter(e, value, metaName);
});

function paletteColosClickAfter(event, value, metaName) {
    const oe = event.originalEvent;
    let isKeyboardTrigger = false;
    let updateDOM = true;
    if (oe?.detail === 0) isKeyboardTrigger = true;
    if (event.shiftKey && isKeyboardTrigger) updateDOM = false;

    if (!event.shiftKey) popupsDisplay('#popups-palette', false);
    if (config.editor.color_picker.recently_auto_sort || metaName !== 'echolive:recently') {
        updatePaletteHistory(getPaletteData(metaName, value), updateDOM);
    }
    if (updateDOM && event.shiftKey && config.editor.color_picker.recently_auto_sort && metaName === 'echolive:recently') {
        $('#popups-palette-recently-content .color-box').eq(0).focus();
    }
}

function getPaletteData(meta, value) {
    if (meta !== 'echolive:recently') {
        const p = echoLiveSystem.registry.getRegistryValue('palette', meta);
        if (p === undefined) return;
        return p.colors.find(e => e.value === value);
    } else {
        const list = localStorageManager.getItem('editor_palette_recently');
        if (!Array.isArray(list)) return;
        return list.find(e => e.value === value);
    }
}

function updatePaletteHistory(data, updateDOM = true) {
    if (typeof data !== 'object' || data === null) return;
    const $paletteRecently = $('#popups-palette-recently-content');
    let list = localStorageManager.getItem('editor_palette_recently') ?? [];
    EchoLiveTools.updateHistoryArray(list, 'value', data, 50);
    localStorageManager.setItem('editor_palette_recently', list);
    if (updateDOM) $paletteRecently.html(
        Popups.paletteContent({
            colors: list
        }, colorIdentificationRules)
    );
}

function loadPaletteHistory(list) {
    if (!Array.isArray(list)) list = localStorageManager.getItem('editor_palette_recently') ?? [];
    const $paletteRecently = $('#popups-palette-recently-content');
    $paletteRecently.html(
        Popups.paletteContent({
            colors: list
        }, colorIdentificationRules)
    );
}

// 表情包点击
$(document).on('click', '#popups-emoji .emoji-box', function(event) {
    let value = $(this).data('value');
    let str = `@{${ value }}`;
    if ($(this).hasClass('is-true-emoji')) str = value;
    insertTextAtCursorForObject({
        id: 'ptext-content',
        text: str,
        forceRepeatBefore: true,
        setFocus: !event.shiftKey
    });
    if (!event.shiftKey) popupsDisplay('#popups-emoji', false);
});

// 纯文本编辑器字数统计和打字心跳包
$(document).on('input', '#ptext-content', function() {
    let length  = [...$(this).val()].length;

    $('#ptext-editor .editor-bottom-bar .length').text($t('editor.form.text_length', { n: length }));

    const now = performance.now();
    if (lastTyping + 1500 < now) {
        lastTyping = now;
        elb.sendTyping($('#ptext-character').val());
    }
});
$(document).on('change', '#ptext-content', function() {
    let length  = [...$(this).val()].length;

    $('#ptext-editor .editor-bottom-bar .length').text($t('editor.form.text_length', { n: length }));
});

// 历史记录编辑
$(document).on('click', '.history-message-item-btn-edit', function() {
    let i = $(this).data('index');

    $('#output-content').val(JSON.stringify(history[i].data, null, 4));
    $('#tabpage-nav-output, #tabpage-nav-output-content').click();
    $('#output-content').focus();
    $('#output-content').select();
});

// 历史记录发送
$(document).on('click', '.history-message-item-btn-send', function() {
    let i = $(this).data('index');
    let $item = $(this).parents('.history-message-item').eq(0);

    $item.find('.sent').text(HistoryMessage.sentAt(EchoLiveTools.formatDate()));
    $item.find('.sent').removeClass('hide');

    if (config.editor.function.history_resend_bubble) $('#history-message-list').prepend($item);
    
    sendMessageData(history[i].data);
    statisticManager.addStatsItemValue('editor.message.resent_count');
    sessionMaxMetric.addValue('editor.message.session.resent_max_count');

    echoLiveSystem.device.vibrateAuto('success');
    editorLogT('editor.log.message.resent');
});

// 历史页清空
$(document).on('click', '#history-btn-clear', function() {
    if (historyClearConfirm) {
        historyClearConfirm = false;
        history = [];
        historyMinimum = 0;
        $('#history-message-list').html('');
        $('#history-editor-controller').html(
            FHUIComponentButton.button(
                $t('editor.history.clear'),
                {
                    id: 'history-btn-clear',
                    type: 'ghost',
                    color: 'danger',
                    size: 'big',
                    icon: 'material:delete',
                }
            )
        );
        $('#history-btn-clear').focus();
    } else {
        historyClearConfirm = true;
        $('#history-editor-controller').html(
            FHUIComponentButton.button(
                $t('ui.cancel'),
                {
                    id: 'history-btn-clear-cancel',
                    size: 'big',
                    icon: 'material:close',
                }
            ) +
            FHUIComponentButton.button(
                $t('editor.history.clear_confirm'),
                {
                    id: 'history-btn-clear',
                    color: 'danger',
                    size: 'big',
                    icon: 'material:check',
                }
            )
        );
        $('#history-btn-clear-cancel').focus();
    }
});

// 历史页取消清空
$(document).on('click', '#history-btn-clear-cancel', function() {
    historyClearConfirm = false;
    $('#history-editor-controller').html(
        FHUIComponentButton.button(
            $t('editor.history.clear'),
            {
                id: 'history-btn-clear',
                type: 'ghost',
                color: 'danger',
                size: 'big',
                icon: 'material:delete',
            }
        )
    );
    $('#history-btn-clear').focus();
});

// 仪表盘点击
$(document).on('click', '.echo-live-client-state-block', function(event) {
    const name = $(this).data('name');
    if (name == '') return;
    const r = elb.clients.filter((e) => {
        return e.name == name;
    })[0];
    if (r.messagesCount > 0 && !r.hidden) {
        if (name.search(/^[a-f\d]{4}(?:[a-f\d]{4}-){4}[a-f\d]{12}$/i) == 0) {
            elb.sendNext(name);
        } else {
            elb.sendNext('@' + name);
        }
        editorLogT('editor.log.broadcast.echo_next_from_self_to_target', { name: name });
        echoLiveSystem.device.vibrateAuto('success');
    }
});

// 仪表盘右键
$(document).on('contextmenu', '.echo-live-client-state-block', function(event) {
    event.preventDefault();
    const name = $(this).data('name');
    const target = $(this).data('target');
    if (name === '') {
        if (!clientTargetButNoClient) {
            sysNotice.sendT('notice.client_target_but_no_client', {}, 'trophy');
            clientTargetButNoClient = true;
        }
        return;
    }

    const next = {
        'none': 'yes',
        'yes': 'not',
        'not': 'none'
    }
    let value = next[target];
    if (value === undefined) value = 'none';
    elb.setClientTarget(name, value);
    editorLogT('editor.log.message.target.' + value, { name: name });
    if (value === 'none') {
        echoLiveSystem.device.vibrateAuto('switch_off');
    } else {
        echoLiveSystem.device.vibrateAuto('switch_on');
    }
});

$('#ptext-character').keydown(function(e) {
    if (e.code === 'Enter') {
        e.preventDefault();
        $('#ptext-content').focus();
        $('#ptext-content').select();
    }
});

$('#ptext-btn-open-document-pip').click(async function() {
    $('#ptext-btn-open-document-pip').prop('disabled', true);

    // 打开 PiP 窗口
    const pipWindow = await documentPictureInPicture.requestWindow({
        width: 500,
        height: 600
    });

    pipWindow.document.documentElement.style.margin = "0";
    pipWindow.document.documentElement.style.padding = "0";
    pipWindow.document.body.style.margin = "0";
    pipWindow.document.body.style.padding = "0";
    pipWindow.document.body.style.overflow = "hidden";

    const iframe = pipWindow.document.createElement('iframe');
    iframe.src = location.href.split('?')[0] + '?pip=1';
    iframe.style.position = "fixed";
    iframe.style.top = "0";
    iframe.style.left = "0";
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "none";

    pipWindow.document.body.appendChild(iframe);

    // 可以在 PiP 窗口关闭时执行一些回调
    pipWindow.addEventListener("unload", () => {
        $('#ptext-btn-open-document-pip').prop('disabled', false);
    });
});

$(document).on('animationend', '.webscreen-message-sent-effect', function() {
    $(this).removeClass('show');
});




let commanderInit = false;

$(document).keydown(function(e) {
    if (e.code === 'Slash' && e.ctrlKey) {
        if ($('#commander-input-panel').hasClass('hide')) {
            $('#commander-input-panel').removeClass('hide');
            $('#commander-input').focus();
            if (!commanderInit) {
                commanderInit = true;
                sysNotice.sendT('notice.commander_tips', {}, 'tips', {}, (e, unit) => {
                    if (e !== 'click') return;
                    window.open('https://sheep-realms.github.io/Echo-Live-Doc/dev/command/', '_blank');
                    unit.close();
                });
            }
        } else {
            $('#commander-input-panel').addClass('hide');
            $('#commander-input').blur();
        }
    }
});

function commanderRun() {
    let cmd = $('#commander-input').val();
    let r;
    let commanderFnModeChange = false;
    if ((commanderFnMode && cmd === '//') || (!commanderFnMode && cmd.substring(0, 2) === '//')) {
        commanderFnMode = !commanderFnMode;
        commanderFnModeChange = true;
    }

    if (commanderFnModeChange) {
        if (commanderFnMode) {
            $('#commander-input-panel').addClass('function-mode');
            cmd = cmd.split('\n');
            if (cmd.length <= 1) return $('#commander-input').val('');
        } else {
            $('#commander-input-panel').removeClass('function-mode');
            return $('#commander-input').val('');
        }
    }

    if (!commanderFnMode) {
        commander.consoleRun(cmd);
    } else {
        r = commander.fn(cmd);
        logMessager.send($t(
            r.state.fail > 0 ? 'command.common.success.function_has_fail' : 'command.common.success.function',
            {
                n: r.state.count,
                success: r.state.success,
                fail: r.state.fail
            }
        ));
        if (r.state.fail > 0) {
            r.log.fail.forEach(e => {
                logMessager.send($t(
                    'command.common.success.function_fail_item',
                    {
                        line: e.line,
                        reason: e.reason
                    }
                ));
            });
        }
    }
    $('#commander-input').val('');
}

function commanderEnter() {
    insertTextAtCursor('commander-input', '\n', '', false, true, false, false, () => '');
}

$('#commander-input').keydown(function(e) {
    if (e.code === 'Enter') {
        e.preventDefault();
        if (commanderFnMode ? !e.ctrlKey : e.ctrlKey) {
            commanderEnter();
        } else {
            commanderRun();
        }
    } else if (e.code === 'Escape') {
        e.preventDefault();
        $('#commander-input-panel').addClass('hide');
        $('#commander-input').blur();
        $('#commander-input').val('');
    }
    commanderInputHeightCheck();
});

$(document).on('input', '#commander-input', commanderInputHeightCheck);

function commanderInputHeightCheck() {
    $('#commander-input-panel').css('height', 'inherit');
    $('#commander-input').css('height', 'auto');
    const scrollHeight = $('#commander-input').prop('scrollHeight');
    $('#commander-input').css('height', scrollHeight + 'px');
    $('#commander-input-panel').css('height', scrollHeight + 'px');
}

$(document).on('click', '#link-open-settings', function(e) {
    if (inOBS) {
        e.preventDefault();
        sysNotice.sendT('notice.open_settings_in_obs');
    }
});



function getEditorControllerShortcuts() {
    const controller = echoLiveSystem.registry.getRegistryArray('editor_controller');
    const editorID = 'ptext-content';
    let shortcuts = [];

    function _getHandler(controllerItem, isAltAction = false) {
        const actionName = isAltAction ? 'alt_action' : 'action';
        const actionData = controllerItem[actionName];
        if (actionData?.type === 'insert_text_at_cursor') {
            return () => {
                insertTextAtCursorForObject({
                    id: editorID,
                    text: actionData?.value?.before ?? '',
                    text2: actionData?.value?.after ?? '@r',
                    forceInputText2: actionData?.value?.forceInputAfter ?? false,
                    forceRepeatBefore: actionData?.value?.forceRepeatBefore ?? false,
                    forceRepeatAfter: actionData?.value?.forceRepeatAfter ?? false,
                    firstClear: actionData?.value?.firstClear ?? false,
                    selectedTextFilter:
                        actionData?.value?.selectedTextFilter
                            ? echoLiveSystem.registry.getRegistryValue(
                                    'editor_controller_method',
                                    actionData?.value?.selectedTextFilter
                                )
                            : undefined,
                    setFocus: actionData?.value?.setFocus ?? true
                })
            };
        } else if (actionData?.type === 'show_popups') {
            return () => {
                popupsDisplay('#' + actionData?.value?.id);
                popupsMoveToElement(
                    '#' + actionData.value?.id,
                    `.editor-controller button[data-value="${ controllerItem.name }"]`
                );
                $(actionData?.value.focus).focus();
            };
        } else if (actionData?.type === 'show_popups_set_option') {
            return () => {
                popupsDisplay('#' + actionData?.value?.id);
                popupsMoveToElement(
                    '#' + actionData.value?.id,
                    `.editor-controller button[data-value="${ controllerItem.name }"]`
                );
                $(actionData?.value.focus).focus();
                $(`#${ actionData.value?.id } .popups-select`).val(actionData.value?.option);
                $(`#${ actionData.value?.id } .popups-select`).trigger('change');
            };
        } else {
            return isAltAction ? undefined : () => {};
        }
    }

    function _getKeys(keys) {
        if (typeof keys === 'string') {
            return 'Ctrl+' + keys;
        } else if (Array.isArray(keys)) {
            let k = [];
            keys.forEach(e => {
                k.push('Ctrl+' + e);
            });
            return k;
        } else {
            return undefined;
        }
    }

    controller.forEach(e => {
        const h = _getHandler(e);
        const h2 = _getHandler(e, true);
        editorControllerHandler[e.name] = h;
        const keys = _getKeys(e.shortcut?.keys)
        let s = {
            keys: keys,
            handler: () => editorControllerHandler[e.name]()
        };
        if (typeof keys === 'string') shortcuts.push(s);

        if (typeof h2 !== 'function') return;
        editorControllerHandlerAlt[e.name] = h2;
        if (typeof keys !== 'string') return;
        let altKeysArray = keys.split('+');
        altKeysArray.splice(altKeysArray.length - 1, 0, 'Alt');
        const altKeys = altKeysArray.join('+');
        let s2 = {
            keys: altKeys,
            handler: () => editorControllerHandlerAlt[e.name]()
        };
        shortcuts.push(s2);
    });

    return shortcuts;
}




// 彩蛋
function getDateNumber() {
    let d = new Date();
    return `${String(d.getMonth() + 1).padStart(2, 0)}${String(d.getDate()).padStart(2, 0)}`;
}

function checkNowDate() {
    let d = new Date();
    let dn = getDateNumber();
    editorLogT('editor.log.welcome', {}, 'tips');
    editorLog(`Language: ${ $t('lang.title') } (ISO 639-3: ${ $t('lang.code_iso_639_3') }, IETF: ${ $t('lang.code_ietf') })`, 'dbug');
    let msg = {
        '0101': `${d.getFullYear()} 年来了！感谢您一直以来对 Echo-Live 的支持！`,
        '0229': '你知道吗：今年是闰年。',
        '0401': [
            '想给你的消息加点料吗？不如试试这个：https://sheep-realms.github.io/Abuser/',
            '近日电信诈骗频发，提高反诈意识你我在行动。邀您阅读反诈指南：https://sheep-realms.github.io/Anti-Fraud-Guidelines/'
        ],
        '0721': 'Ciallo～(∠·ω< )⌒★',
        '0914': '2023 年的今天，Echo Live 诞生了！',
        '1231': '哇哦，今年只剩下最后一天了，您要和我一起跨年吗？'
    }

    if (msg[dn] != undefined) {
        if (Array.isArray(msg[dn])) {
            editorLog(msg[dn][Math.floor(Math.random() * msg[dn].length)], 'tips');
        } else {
            editorLog(msg[dn], 'tips');
        }
    }
}



$(window).resize(function() {
    if (inOBS && devicePixelRatioChanged === 0 && initDevicePixelRatio != window.devicePixelRatio) {
        devicePixelRatioChanged = 1;
        sysNotice.sendT('notice.browser_zoom', {}, 'tips');
    } else if (devicePixelRatioChanged === 1 && initDevicePixelRatio == window.devicePixelRatio) {
        devicePixelRatioChanged = -1;
        sysNotice.sendTHasTitle('notice.browser_zoom_reset', {}, 'trophy');
    }
});

let keyboardOpen = false;

function adjustForKeyboard() {
    const keyboardOffset = window.innerHeight - window.visualViewport.height * window.visualViewport.scale;
    if (!keyboardOpen && keyboardOffset > 128) {
        keyboardOpen = true;
        // sysNotice.send('keyboard_open');
        if (config.echolive.broadcast.enable) $('#ptext-btn-send-2').removeClass('hide');
    } else if (keyboardOpen && keyboardOffset <= 128 - 8) {
        keyboardOpen = false;
        // sysNotice.send('keyboard_close');
        $('#ptext-btn-send-2').addClass('hide');
    }
}

window.visualViewport.addEventListener('resize', adjustForKeyboard);

let editorInFullscreen = false;

function toggleEditorFullscreen() {
    if (!document.fullscreenElement) {
        $('#workspace-editor-base').get(0).requestFullscreen({
            navigationUI: 'show'
        }).then(() => {
            editorInFullscreen = true;
        }).catch((err) => {
            alert(`尝试启用全屏模式时出错：${err.message}（${err.name}）`);
        });
    } else {
        document.exitFullscreen();
            editorInFullscreen = false;
    }
}



$(document).on('click', '#ptext-btn-statistic-export', () => {
    const data = statisticManager.exportStatistic();
    uniWindow.textareaWindow(
        JSON.stringify(data, null, 4),
        $t('editor.form.label.statistic_export'),
        {
            size: {
                width: 'min(calc(100vw - var(--gap-middle) * 4), 640px)',
                height: 'min(calc(100vh - var(--gap-middle) * 4), 640px)'
            },
            maskClosable: true,
            textarea: {
                class: 'code',
                readOnly: true
            }
        }
    );
});

$(document).on('click', '#ptext-btn-statistic-view', () => {
    statisticManager.addStatsItemValue('misc.view_statistic_count');
    const data = statisticManager.exportStatistic();
    uniWindow.window(
        StatisticReportFactory.statsTable(data),
        $t('editor.form.label.statistic_view'),
        {
            size: {
                width: 'min(calc(100vw - var(--gap-middle) * 4), 640px)',
                height: 'min(calc(100vh - var(--gap-middle) * 4), 640px)'
            },
            maskClosable: true,
            textarea: {
                class: 'code',
                readOnly: true
            },
            expandClass: 'statistic-view-window'
        }
    );
});

function commitStatistic() {
    const sessionDuration = Math.round(performance.now() / 1000);
    statisticManager.updateStatsItemMaxValue('editor.overview.session_duration_max_second', sessionDuration);
}

window.addEventListener('beforeunload', function () {
    const sessionDuration = Math.round(performance.now() / 1000);
    statisticManager.addStatsItemValue('editor.overview.session_duration_total_second', sessionDuration);
    commitStatistic();
});