const lang_zho_Hant_HK = {
    lang: {
        code_iso_639_3: "zho-Hant-HK",
        code_ietf: "zh-Hant-HK",
        title: "繁體中文（香港特別行政區）"
    },
    localization: {
        bracket: "（{text}）",
        comma: "，",
        date_common: "{y}-{MM}-{dd}",
        date_time_common: "{y}-{MM}-{dd} {hh}:{mm}:{ss}",
        date: "{y} 年 {M} 月 {d} 日",
        date_pad_zero: "{y} 年 {MM} 月 {dd} 日",
        date_time: "{y} 年 {M} 月 {d} 日 {h}:{mm}:{ss}",
        date_time_pad_zero: "{y} 年 {MM} 月 {dd} 日 {hh}:{mm}:{ss}",
        ellipsis: "…",
        time_common: "{hh}:{mm}:{ss}",
        time_non_sec: "{hh}:{mm}",
        spacing: {
            number_compact: " ",
            compact_unit: "",
            unit_suffix: "",
        }
    },
    ui: {
        confirm: "確定",
        cancel: "取消",
        ok: "好",
        yes: "是",
        no: "否",
        save: "保存",
        save_as: "另存為",
        staging: "暫存",
        close: "關閉",
        off: "關閉",
        on: "開啟",
        disable: "禁用",
        enable: "啟用",
        enable_all: "全部啟用",
        edit: "編輯",
        send: "發送",
        reset: "重置",
        clear: "清空",
        delete: "刪除",
        undo: "撤銷",
        input: "輸入",
        output: "輸出",
        import: "導入",
        export: "導出",
        re_export: "重新導出",
        more_info: "了解詳情",
        detail: "詳細信息",
        add: "添加",
        remove: "移除",
        move_up: "上移",
        move_down: "下移",
        move_left: "左移",
        move_right: "右移",
        audition: "試聽",
        download: "下載",
        search: "搜索",
        empty: "（空）",
        default: "默認",
        missingno: {
            no_author: "未署名",
            no_name: "未命名"
        }
    },
    unit: {
        char: "字",
        count: "次",
        day: "天",
        long_sec: "{m} 分鐘 {s} 秒 | {h} 小時 {m} 分鐘 {s} 秒 | {d} 天 {h} 小時 {m} 分鐘 {s} 秒",
        ms: "毫秒",
        rate: "%",
        sec: "秒"
    },
    avatar: {
        common: {
            action: {
                angry: "憤怒",
                awkward: "尷尬",
                cry: "哭",
                doubt: "疑惑",
                laugh: "笑",
                idle: "閒置",
                missingno: "動作丟失",
                panic: "驚恐",
                screaming: "大叫",
                shaded: "黑臉",
                shy: "害羞",
                smile: "微笑"
            },
            scene: {
                bust: "半身",
                face: "頭像",
                face_cu: "臉部特寫",
                full: "全身",
                heel: "足上",
                knee: "膝上",
                long: "遠景"
            }
        },
        echo_otone: {
            name: "Echo 追音",
            description: "Echo 追音（<span lang='ja'>エコー追音</span>）是一位活潑可愛的少女，樂於傾聽各種聲音，解讀各種文字，幫助人們建立溝通的橋樑，並以自己喜歡的方式傳播自己的所見所聞。",
            license: "Echo-Live 虛擬形象 “Echo 追音” 授權協議"
        }
    },
    border_style: {
        none: "無",
        solid: "實線",
        dashed: "虛線",
        dotted: "點線",
        double: "雙實線",
        groove: "凹槽",
        ridge: "凸脊",
        inset: "嵌入",
        outset: "突出"
    },
    broadcast: {
        client: {
            type: {
                character: "Echo Live Character",
                client: "未知客戶端",
                editor: "Echo-Live Editor",
                history: "Echo-Live History",
                live: "Echo-Live",
                unknown: "未知終端"
            }
        }
    },
    character: {
        avatar_switch_effect: {
            none: "無",
            fade_in: "淡入"
        }
    },
    color_identification_rule: {
        none: "無",
        colorsym: "ColorSym"
    },
    command: {
        common: {
            fail: {
                exceed_maximum_value: "邏輯錯誤：'{n}' 太大了，最大只能為 {max}",
                exceed_minimum_value: "邏輯錯誤：'{n}' 太小了，最小只能為 {min}",
                invalid_json: "語法錯誤：無效的 JSON",
                invalid_key_name: "語法錯誤：'{name}' 不是一個有效的鍵名",
                invalid_number: "語法錯誤：無效的數字",
                missing_parameter: "語法錯誤：缺少必要參數",
                unknown_option: "語法錯誤：不存在名為 '{name}' 的選項",
                not_broadcast: "運行失敗：廣播未啟動"
            },
            label: {
                function_mode: "函數模式"
            },
            success: {
                broadcast_everyone: "已廣播 {action} 消息",
                broadcast_target: "已發送 {action} 消息至 {name}",
                function: "已執行函數中的 {n} 條命令",
                function_fail_item: "- 第 {line} 行：{reason}",
                function_has_fail: "已執行函數中的 {n} 條命令，失敗 {fail} 條，失敗原因為："
            }
        },
        clearlocalstorage: {
            success: "請在彈出對話框中確認清除本地存儲數據"
        },
        getlang: {
            success: {
                code: "當前語言的 ISO 639-3 代碼為：{ @lang.code_iso_639_3 }",
                ietf: "當前語言的 IETF 代碼為：{ @lang.code_ietf }",
                name: "當前語言的名稱為：{ @lang.title }"
            }
        },
        var: {
            success: {
                del: "已刪除 {stack} 堆中變量 {name}",
                get: "{stack} 堆中變量 {name} 的值為 {value}",
                set: "已設置 {stack} 堆中變量 {name} 的值為 {value}"
            },
            fail: {
                var_undefined: "{stack} 堆中變量 {name} 未定義"
            }
        }
    },
    config: {
        data_version: {
            _title: "數據版本",
            _description: "配置文件的數據版本。"
        },
        search: {
            _title: "搜索",
            _description: "搜索所有配置項",
            label: {
                search: "搜索配置項"
            },
            aria_label: {
                result: "搜索結果{index}：{title}",
                result_has_group: "搜索結果{index}：{group}，{title}"
            }
        },
        global: {
            _title: "全局",
            _description: "一些影響全局的設置",
            language: {
                _title: "界面語言",
                _description: "後台頁面的界面語言。"
            },
            theme: {
                _title: "全局主題",
                _description: "控制對話框、歷史記錄等面向觀眾展示的界面主題。關於可用的主題請見<a href='https://sheep-realms.github.io/Echo-Live-Doc/custom/theme/' target='_blank'>幫助文檔</a>。<br>為了主題樣式的表現正常，請在 OBS 選中對話框（包括歷史記錄在內的其他前台頁面），右鍵，在彈出菜單中找到 “混合方式”，選擇 “關閉 sRGB”。"
            },
            theme_variant: {
                _title: "全局主題變體",
                _description: "一些主題具有多種樣式變體，如更換配色方案、調整不透明度等。留空則使用默認樣式。<br>您還可以使用場景屬性實現在不同的場景中使用不同的樣式，詳見<a href='https://sheep-realms.github.io/Echo-Live-Doc/custom/theme/#scene-attribute' target='_blank'>幫助文檔</a>。"
            },
            theme_script_enable: {
                _title: "啟用全局主題腳本",
                _description: "一些高級效果可能需要啟用主題腳本才能正常使用。目前所有預製主題均不包含腳本。<br>腳本中可以執行任意代碼，請謹慎安裝需要您啟用腳本的第三方主題。"
            },
            color_scheme: {
                _title: "後台配色方案",
                _description: "控制後台界面的配色。",
                _value: {
                    auto: "跟隨系統",
                    dark: "深色",
                    light: "淺色"
                }
            },
            touchscreen_layout: {
                _title: "啟用觸控螢幕佈局",
                _description: "使用更大尺寸的佈局以方便觸控螢幕操作。"
            },
            controller_layout_reverse: {
                _title: "反轉控制器按鈕佈局",
                _description: "根據閱讀方向將重要按鈕放置於最先被閱讀的位置。"
            },
            thin_scrollbar: {
                _title: "啟用細滾動條",
                _description: "使用較細的滾動條替換默認滾動條。"
            },
            live_font_weight: {
                _title: "前台默認字重",
                _description: "前台頁面的默認字重，可被主題的樣式設置或消息格式覆蓋。"
            }
        },
        echo: {
            _title: "Echo",
            _description: "Echo 相關配置",
            print_speed: {
                _title: "打印速度",
                _description: "每個字符打印循環的延遲時間（毫秒），最小值為 4。"
            },
            html_format_enable: {
                _title: "啟用 HTML 過濾器",
                _description: "啟用此過濾器後，HTML 語義元素會被轉義，可以顯示多個連續空格。關閉此過濾器有腳本注入風險。"
            }
        },
        echolive: {
            _title: "Echo-Live",
            _description: "Echo-Live 相關配置",
            style: {
                _title: "主題樣式",
                _description: "設置對話框的樣式",
                live_theme: {
                    _title: "對話框主題",
                    _description: "留空則使用全局主題。關於可用的主題請見<a href='https://sheep-realms.github.io/Echo-Live-Doc/custom/theme/' target='_blank'>幫助文檔</a>。"
                },
                live_theme_variant: {
                    _title: "對話框主題變體",
                    _description: "留空則使用全局主題變體。"
                },
                live_theme_script_enable: {
                    _title: "啟用對話框主題腳本",
                    _description: "此配置項需要啟用全局主題腳本才能生效。"
                },
            },
            layout: {
                _title: "佈局",
                _description: "對話框的內容佈局",
                username_text_align_right: {
                    _title: "說話人靠右對齊",
                    _description: "將說話人一欄靠向對話框右側。"
                },
                diplay_controller: {
                    _title: "顯示控制欄",
                    _description: "顯示對話框底部的 “SAVE”、“LOAD” 等模擬按鈕。"
                },
                controller: {
                    _title: "控制欄內容",
                    _description: "控制欄中的模擬按鈕，可以由文字和圖標組成。"
                }
            },
            broadcast: {
                _title: "廣播",
                _description: "Echo-Live 的基本工作模式",
                enable: {
                    _title: "啟用廣播",
                    _description: "可通過編輯器直接發送消息，啟用此項將禁用消息輪詢。"
                },
                channel: {
                    _title: "廣播頻道",
                    _description: "如果您不知道這是甚麼請不要動它。"
                },
                websocket_enable: {
                    _title: "啟用 WebSocket",
                    _description: "如果沒人要求您這麼做，請不要動它。<br>廣播模式下啟用 WebSocket 可連接至伺服器以從第三方軟件獲取消息。<br>可從伺服器接收的消息和廣播消息一致，發送的消息須使用類似於 JSON.stringify 的方法序列化。<br>詳見<a href='https://sheep-realms.github.io/Echo-Live-Doc/dev/broadcast/' target='_blank'>幫助文檔</a>。"
                },
                websocket_url: {
                    _title: "WebSocket 連接地址",
                    _description: "提供 WebSocket 連接的伺服器地址，使用 ws:// 或 wss:// 協議頭。"
                },
                websocket_reconnect_limit: {
                    _title: "WebSocket 最大重連嘗試次數",
                    _description: "連接關閉和連接失敗將會嘗試重連，一旦超過重連嘗試次數限制將不再嘗試重連。"
                },
                experimental_api_enable: {
                    _title: "啟用實驗性 API",
                    _description: "實驗性 API 包含了一些危險操作，實現一些特殊功能可能是必要的，但如果使用不當可能會造成嚴重後果。<br>請開發者注意，如果您提供的產品需要啟用此實驗性 API，請務必說明您不得不這麼做的原因。<br>請用戶注意，如果您使用的第三方軟件要求您啟用實驗性 API 而未說明理由，非常不推薦您照做。"
                }
            },
            messages_polling: {
                _title: "消息輪詢",
                _description: "早期版本中廣播系統的替代",
                enable: {
                    _title: "啟用消息輪詢",
                    _description: "定時監聽 start.js 的內容更改而無需手動刷新，關閉則使用舊版手動操作。<br>啟用廣播將禁用此功能。"
                },
                tick: {
                    _title: "消息輪詢間隔",
                    _description: "值越小響應越快，性能消耗越高。"
                },
            },
            sleep: {
                _title: "休眠機制",
                _description: "頁面不可見時使對話框休眠",
                enable: {
                    _title: "啟用休眠機制",
                    _description: "當頁面不可見時休眠以防止計時器失效所引發的災難性演出。<br>特別強調：如果您不了解這是甚麼，請不要關閉它。<br>- 如果您只是想方便在瀏覽器中預覽而臨時關閉它，請一定不要忘記打開。"
                },
                during_printing_stop_print: {
                    _title: "在打印期間休眠立即停止打印",
                    _description: "防止計時器失效導致打印過程阻塞。"
                },
            },
            print_audio: {
                _title: "打印音效",
                _description: "在每次輸出字符時播放音效",
                enable: {
                    _title: "啟用打印音效",
                    _description: ""
                },
                name: {
                    _title: "打印音效",
                    _description: "選擇您喜歡的打印音效。"
                },
                volume: {
                    _title: "音效音量",
                    _description: "1 為最大。"
                },
                rate: {
                    _title: "音效播放速度",
                    _description: "1 為原速。"
                },
                subtrack_volume: {
                    _title: "子軌道音效音量",
                    _description: "當主軌道打印結束且子軌道仍在打印時的音量。"
                },
                subtrack_rate: {
                    _title: "子軌道音效播放速度",
                    _description: "當主軌道打印結束且子軌道仍在打印時的播放速度。"
                }
            },
            next_audio: {
                _title: "新對話入場音效",
                _description: "在每條消息開始打印時播放音效",
                enable: {
                    _title: "啟用新對話入場音效",
                    _description: ""
                },
                name: {
                    _title: "入場音效",
                    _description: "選擇您喜歡的入場音效。"
                },
                volume: {
                    _title: "音效音量",
                    _description: "1 為最大。"
                },
                rate: {
                    _title: "音效播放速度",
                    _description: "1 為原速。"
                }
            },
            print_effect: {
                _title: "字符打印動效",
                _description: "打印每個字符時所使用的動畫效果",
                name: {
                    _title: "打印動效",
                    _description: "選擇您喜歡的打印動效。<br>請注意：消息格式中的一些高級動效可能會覆蓋字符打印動效。如果您需要使用這些高級動效，建議您關閉字符打印動效。"
                },
                duration: {
                    _title: "動效用時",
                    _description: "播放動畫所需時間。"
                },
                scale: {
                    _title: "動效規模乘數",
                    _description: "動畫的運動幅度乘數。"
                },
                timing_function: {
                    _title: "動效時間曲線",
                    _description: "動畫在不同時間段的運動速度。"
                }
            },
            display: {
                _title: "隱去與顯現動畫",
                _description: "調整對話框的隱去與顯現動畫的參數",
                auto: {
                    _title: "閒置時自動隱去",
                    _description: "啟用後，對話框會在保持沒有任何動作一段時間後自動隱去。"
                },
                hidden_wait_time: {
                    _title: "閒置等候時間",
                    _description: "進入閒置狀態的最小等候時間。"
                },
                long_text_compensation_rate: {
                    _title: "長文本等候時間補償率",
                    _description: "當消息文本過長時會額外補償一些等候時間，設為 0 則禁用。"
                },
                hidden_time: {
                    _title: "隱去動畫用時",
                    _description: "對話框隱去所需時間。"
                },
                show_time: {
                    _title: "顯現動畫用時",
                    _description: "對話框顯現所需時間。"
                }
            },
            typing: {
                _title: "輸入提示",
                _description: "當編輯器正在輸入時顯示輸入提示",
                enable: {
                    _title: "啓用輸入提示",
                    _description: "啓用後，當編輯器正在輸入時，對話框底部的控制欄會被替換為輸入提示消息。<br>關閉控制欄不會影響此功能。"
                },
                username_enable: {
                    _title: "顯示説話人",
                    _description: "在輸入提示消息中顯示説話人，這在多人聯動時很有用。"
                },
                max_username_length: {
                    _title: "説話人最大長度",
                    _description: "説話人名稱的最大長度，超出此長度的部分會被截斷。<br>設為 0 禁用此限制。"
                },
                label: {
                    _title: "消息內容",
                    _description: "選擇要顯示的消息內容。"
                }
            },
            speech_synthesis: {
                _title: "講述人",
                _description: "使用系統語音合成接口讀出消息內容",
                enable: {
                    _title: "啟用講述人",
                    _description: ""
                },
                voice: {
                    _title: "語音資源",
                    _description: "在這裏選擇可用的語音資源，留空則使用系統默認值。<br>如果沒有下拉列表，則說明沒有本地語音資源可用。<br>當所選擇的值不可用時，將使用系統默認值。"
                },
                pitch: {
                    _title: "音高",
                    _description: "1 為基準音高。"
                },
                rate: {
                    _title: "語速",
                    _description: "1 為基準速度。"
                },
                delay: {
                    _title: "延遲",
                    _description: "在消息發出後延遲讀出。"
                },
                speech_emoji: {
                    _title: "讀出表情符號",
                    _description: "啟用後講述人將會讀出消息中的 emoji 符號和表情圖片的描述。<br>其他特殊符號不受影響。"
                },
                speech_subtrack: {
                    _title: "讀出子軌道",
                    _description: "讓子軌道的字符也會被講述人讀出。"
                },
                ignored_characters: {
                    _title: "忽略的字符",
                    _description: "指定一些字符不會被講述人讀出。"
                }
            },
            image: {
                _title: "圖片",
                _description: "對話框消息中顯示的圖片",
                enable: {
                    _title: "啟用圖片",
                    _description: "啟用後可以在消息中插入圖片。"
                },
                allow_data_url_and_relative_url: {
                    _title: "允許 Data URL 和相對地址",
                    _description: "允許使用 Data URL 格式傳輸圖片和使用相對地址。<br>禁用將無法在編輯器中通過導入文件設定圖片，且只能使用 http(s):// 和 file:/// 協議頭的地址。<br>特別提醒：不要導入大得離譜的圖片！"
                },
                default_max_size: {
                    _title: "默認最大圖片尺寸",
                    _description: "控制圖片在對話框中的默認最大尺寸。單位：em（相對於字符尺寸的長度單位）。"
                }
            },
            filter: {
                _title: "過濾器",
                _description: "控制消息過濾器的狀態",
                enable: {
                    _title: "啟用過濾器",
                    _description: "啟用後，Echo-Live 會在收到消息時運行已註冊的過濾器。"
                },
                duplicate_chinese_mood_symbol_slice_enable: {
                    _title: "連續重複的中文語氣符號切片過濾器",
                    _description: "將連續重複的中文語氣符號切分為不連續的語義單元，以修復連續使用符號產生意外折行的問題。"
                }
            }
        },
        editor: {
            _title: "編輯器",
            _description: "編輯器相關配置",
            function: {
                _title: "功能",
                _description: "編輯器中的功能",
                tabpage_config_enable: {
                    _title: "顯示配置標籤頁",
                    _description: "編輯器中的配置標籤頁用於控制輸出內容格式，僅編寫代碼時有用。"
                },
                tabpage_output_enable: {
                    _title: "顯示輸出標籤頁",
                    _description: "編輯器生成的代碼會在此標籤頁導出。輸出標籤頁在廣播模式下還可以發送自定義消息。"
                },
                client_state_panel_enable: {
                    _title: "顯示對話框狀態儀錶板",
                    _description: "儀錶板可以顯示所有對話框的狀態，綠色為啟動，紅色為休眠，灰色則表示沒有對話框加入頻道。<br>如果您添加了多個對話框，建議您啟用此項。<br>如果您是紅綠色盲，請在可訪問性設置中啟用紅綠色盲。<br>- 啟用後，藍色填充為啟動，藍色邊框為休眠。"
                },
                history_resend_bubble: {
                    _title: "歷史消息再發送時上浮",
                    _description: "歷史消息再次發送時使歷史記錄回到頂部"
                },
                history_maximum: {
                    _title: "歷史消息數量上限",
                    _description: "設為 -1 則不設上限。"
                },
                log_line_maximum: {
                    _title: "日誌行數上限",
                    _description: "設為 -1 則不設上限。"
                },
                images_cache_maximum: {
                    _title: "自定義消息圖片緩存數上限",
                    _description: "設為 -1 則不設上限。"
                }
            },
            form: {
                _title: "表單預填充",
                _description: "編輯器初始化時表單的默認填充內容",
                username: {
                    _title: "初始說話人",
                    _description: "編輯器啟動後在說話人輸入框中默認填充的內容。"
                },
                quote_before: {
                    _title: "引用符號（開頭）",
                    _description: ""
                },
                quote_after: {
                    _title: "引用符號（結尾）",
                    _description: ""
                },
                ontput_before_enable: {
                    _title: "啟用在輸出內容前插入內容",
                    _description: ""
                },
                output_before: {
                    _title: "在輸出內容前插入的內容",
                    _description: "用於生成可執行的消息發送命令。"
                },
                ontput_after_enable: {
                    _title: "啟用在輸出內容後插入內容",
                    _description: ""
                },
                output_after: {
                    _title: "在輸出內容後插入的內容",
                    _description: "用於生成可執行的消息發送命令。"
                }
            },
            websocket: {
                _title: "WebSocket",
                _description: "將編輯器連接到 WebSocket 伺服器",
                enable: {
                    _title: "啟用 WebSocket",
                    _description: "如果沒人要求您這麼做，請不要動它。<br>廣播模式下啟用 WebSocket 可連接至伺服器以從通過第三方軟件發送消息。<br>可從伺服器接收的消息和廣播消息一致，發送的消息須使用類似於 JSON.stringify 的方法序列化。<br>詳見<a href='https://sheep-realms.github.io/Echo-Live-Doc/dev/broadcast/' target='_blank'>幫助文檔</a>。"
                },
                url: {
                    _title: "連接地址",
                    _description: "提供 WebSocket 連接的伺服器地址，使用 ws:// 或 wss:// 協議頭。"
                },
                auto_url: {
                    _title: "自動設置連接地址",
                    _description: "通過 HTTP(S) 協議訪問編輯器時，直接使用訪問地址作為連接地址，無需手動設置。"
                },
                reconnect_limit: {
                    _title: "最大重連嘗試次數",
                    _description: "連接關閉和連接失敗將會嘗試重連，一旦超過重連嘗試次數限制將不再嘗試重連。"
                },
                disable_broadcast: {
                    _title: "啟用 WebSocket 時禁用廣播頻道",
                    _description: "當編輯器和客戶端處於同一瀏覽器環境時，同時啟用 WebSocket 和廣播會導致客戶端收到重複指令。"
                }
            },
            color_picker: {
                _title: "拾色器",
                _description: "拾色器相關配置",
                palette: {
                    _title: "啟用的色板",
                    _description: "拾色器中有多種色板可供挑選。<br>若要挑選啟用的色板或調整排序，請反選 “全部啟用”，並在下方文本框中輸入色板名稱，一&#65279;行一&#65279;個。",
                    all_selected: "全部啟用"
                },
                recently_auto_sort: {
                    _title: "最近使用色板重新排序",
                    _description: "在最近使用色板中使用顏色時將所使用的顏色移動至首位。<br>無論是否啟用，在進行鍵盤導航時，按住 Shift 鍵連續使用顏色不會發生顯性重排。"
                },
                contrast_enable: {
                    _title: "啟用 WCAG 顏色對比度測試",
                    _description: "在拾色器中顯示顏色對比面板和 WCAG 顏色對比度測試結果。"
                },
                contrast_background_color: {
                    _title: "WCAG 顏色對比度測試面板參考背景色",
                    _description: "僅支持十六進制顏色碼。<br>請注意：背景色的 Alpha 通道會被忽略。<br>- 如果您的對話框背景顏色是半透明或全透明將無法正確計算對比度，請您自行採集混合後的背景顏色。"
                },
                contrast_threshold: {
                    _title: "WCAG 顏色對比度測試面板對比度參考閾值",
                    _description: "對比度低於此值視為測試失敗。"
                }
            },
            emoji_picker: {
                _title: "表情選擇器",
                _description: "表情選擇器相關配置",
                emoji: {
                    _title: "啟用的表情包",
                    _description: "表情選擇器中預製了一些表情包。<br>預製的表情包有 emoji、sheep-realms:pixel-head 和 sheep-realms:other。<br>若要挑選啟用的表情包或調整排序，請反選 “全部啟用”，並在下方文本框中輸入表情包名稱，一&#65279;行一&#65279;個。",
                    all_selected: "全部啟用"
                }
            }
        },
        history: {
            _title: "歷史記錄",
            _description: "面向觀眾展示的歷史記錄",
            style: {
                _title: "主題樣式",
                _description: "設置歷史記錄的樣式",
                history_theme: {
                    _title: "歷史記錄主題",
                    _description: "留空則使用全局主題。關於可用的主題請見<a href='https://sheep-realms.github.io/Echo-Live-Doc/custom/theme/' target='_blank'>幫助文檔</a>。"
                },
                history_theme_variant: {
                    _title: "歷史記錄主題變體",
                    _description: "留空則使用全局主題變體。"
                },
                history_theme_script_enable: {
                    _title: "啟用歷史記錄主題腳本",
                    _description: "此配置項需要啟用全局主題腳本才能生效。"
                }
            },
            layout: {
                _title: "佈局",
                _description: "歷史記錄的內容佈局",
                message_list_reverse: {
                    _title: "歷史記錄倒序排列",
                    _description: "歷史記錄按照發送時間由新到舊排列。"
                },
                message_item_reverse: {
                    _title: "歷史記錄佈局左右翻轉",
                    _description: "翻轉後的排列從左到右依次是：發送時間、消息內容、說話人。"
                },
                display_username: {
                    _title: "顯示說話人",
                    _description: "在歷史記錄中顯示說話人。"
                },
                display_time: {
                    _title: "顯示發送時間",
                    _description: "在歷史記錄中顯示發送時間。"
                }
            },
            message: {
                _title: "消息",
                _description: "歷史記錄的消息處理邏輯",
                remove_continuous_duplicate: {
                    _title: "去除連續的重複消息",
                    _description: "如果場景中有多個對話框同時接收消息，啟用此項可避免重複記錄歷史消息。"
                },
                latest_message_hide: {
                    _title: "隱藏最新的歷史記錄",
                    _description: "對話框在開始打印消息時會立即發送消息到歷史記錄中，啟用此項可避免最新消息立即顯示在歷史記錄中。"
                },
                live_display_hidden_latest_message_show: {
                    _title: "對話框隱去時顯示最新的歷史記錄",
                    _description: "在對話框隱去時顯示被隱藏的最新的歷史記錄。"
                }
            },
            text_style: {
                _title: "文本樣式",
                _description: "控制歷史記錄解析哪些文本樣式",
                enable: {
                    _title: "啓用富文本解析",
                    _description: "啓用歷史記錄的富文本解析，不支持圖片、動效等高級樣式。<br>若禁用則只顯示純文本。"
                },
                allow_basic_style: {
                    _title: "允許解析基本樣式",
                    _description: "包括粗體、斜體、下劃線、刪除線、字重、上標和下標。"
                },
                allow_color: {
                    _title: "允許解析文本顏色",
                    _description: "請留意歷史記錄的背景，某些文本顏色可能難以辨認。"
                },
                allow_background_color: {
                    _title: "允許解析背景顏色",
                    _description: "背景顏色與文本顏色對比度過低會難以辨認。"
                },
                allow_font_size: {
                    _title: "允許解析字號",
                    _description: "過大的字號可能會導致內容過於擁擠，過小的字號可能會難以辨認。"
                }
            }
        },
        character: {
            _title: "形象播放器",
            _description: "用於展示立繪或頭像的播放器",
            avatar: {
                _title: "默認形象",
                _description: "設置默認所使用的形象及其參數",
                name: {
                    _title: "形象",
                    _description: "Echo-Live 內置了“Echo 追音”作為默認形象。"
                },
                action: {
                    _title: "動作",
                    _description: "默認所使用的動作名稱，留空則使用默認值。<br>不同的形象會有不同的動作可選，請根據您選擇的形象來選擇動作。"
                },
                scene: {
                    _title: "鏡頭",
                    _description: "默認所使用的鏡頭名稱，留空則使用默認值。<br>不同的形象會有不同的鏡頭可選，請根據您選擇的形象來選擇鏡頭。"
                }
            },
            avatar_switch_effect: {
                _title: "形象切換動效",
                _description: "切換形象或動作時默認所使用的動畫效果",
                name: {
                    _title: "切換動效",
                    _description: "切換形象或動作時默認所使用的動畫效果。"
                },
                duration: {
                    _title: "動效用時",
                    _description: "播放動畫所需時間。"
                },
                scale: {
                    _title: "動效規模乘數",
                    _description: "動畫的運動幅度乘數。"
                },
                timing_function: {
                    _title: "動效時間曲線",
                    _description: "動畫在不同時間段的運動速度。"
                }
            },
        },
        accessibility: {
            _title: "可訪問性",
            _description: "可訪問性相關配置",
            font_size: {
                _title: "字體大小",
                _description: "調整後台頁面文本的字體大小。",
                small: "小",
                middle: "適中",
                large: "大",
                extra_large: "特大",
                example_1: "你的愛還不夠啊！",
                example_2: "我對普通的人類沒有興趣！",
            },
            use_short_language_iso_code: {
                _title: "使用短 ISO 語言代碼",
                _description: "如果您的螢幕閱讀器只能識別兩位 ISO 語言代碼（即不支持擴展語言代碼），請啟用此配置項。這可能會導致一些字符不能正確選用變體字形。"
            },
            unlock_page_width: {
                _title: "解鎖頁面寬度",
                _description: "不再限制頁面內容寬度，這可以優化在較大字體佈局下的顯示效果。"
            },
            high_contrast: {
                _title: "高對比度",
                _description: "提高後台頁面的對比度，並對焦點元素顯示高亮邊框。<br><span class='accessibility-high-contrast-hide'>此功能會遵循您的系統設置自動開啓。</span><span class='accessibility-high-contrast-show'>由於您的系統設置，此功能已默認開啓。</span>"
            },
            high_contrast_outline_color: {
                _title: "焦點高亮邊框顏色",
                _description: "焦點元素將會顯示一個醒目邊框。此配置可更改其顏色。"
            },
            high_contrast_outline_size: {
                _title: "焦點高亮邊框尺寸",
                _description: "焦點元素邊框的寬度。"
            },
            high_contrast_outline_style: {
                _title: "焦點高亮邊框樣式",
                _description: "焦點元素邊框的樣式。"
            },
            protanopia_and_deuteranopia: {
                _title: "紅綠色盲",
                _description: "綠色（安全）功能色會以藍色（通用）代替，以便和功能差異較大的黃色（警告）和紅色（危險）作出區分。"
            },
            color_identification_rule: {
                _title: "色彩編碼符號方案",
                _description: "使用色彩編碼符號為調色板標識顏色。<br>色彩編碼符號是一種用於表達色彩信息的輔助符號，可幫助色盲人士識別顏色。"
            },
            link_underline: {
                _title: "總是顯示鏈接下劃線",
                _description: "為鏈接添加下劃線使其更醒目。"
            },
            animation_disable: {
                _title: "禁用動畫",
                _description: "禁用所有動畫和過渡效果。"
            },
            power_saving_mode: {
                _title: "禁用高開銷效果",
                _description: "禁用後台頁面所有高性能消耗的畫面效果。"
            },
            send_on_enter: {
                _title: "按 Enter 鍵發送消息",
                _description: "只需按下 Enter 鍵即可發送消息，按下 Ctrl + Enter 鍵換行。"
            }
        },
        advanced: {
            _title: "高級設定",
            _description: "一些複雜的設置",
            _warn: "警告：除非您知道您在幹甚麼，否則請不要動這裏的設置。",
            broadcast: {
                _title: "廣播",
                _description: "廣播的高級設定",
                allow_name_duplicate: {
                    _title: "允許識別名重複",
                    _description: "允許終端識別名出現重複，這可能會引發意料之外的情況。"
                },
                allow_send_duplicate_message: {
                    _title: "允許發送重複消息",
                    _description: "對話框收到重複消息時會再次打印而非忽略，這將會失去防抖機制。"
                },
                websocket_heartbeat_backoff_scale: {
                    _title: "WebSocket 心跳包並發退避比率",
                    _description: "為了減輕 WebSocket 伺服器同時連接多個客戶端時的心跳包並發壓力，心跳包會以 UUID 為種子隨機延遲 0 ~ 4095 毫秒發送。<br>調整比率可改變延遲長度。設為 0 可禁用並發退避。<br>默認的隨機範圍已足以應對常規使用場景，除非您試圖組建一個大型網絡。"
                },
                websocket_heartbeat_duration: {
                    _title: "WebSocket 心跳包間隔",
                    _description: "每一個 WebSocket 心跳包之間的間隔。並發退避不會影響間隔，只會影響偏移量。<br>設為 0 可禁用心跳包。"
                }
            },
            editor: {
                _title: "編輯器",
                _description: "編輯器的高級設定",
                forced_display_split_message: {
                    _title: "強制顯示“{ @editor.form.label.split_message }”選項",
                    _description: "即使沒有開啟對話框狀態儀錶板也顯示此選項。"
                },
                history_minimum_breaker_threshold: {
                    _title: "歷史記錄底部游標熔斷閾值",
                    _description: "設為 -1 可禁用此機制。"
                }
            },
            settings: {
                _title: "配置文件編輯器",
                _description: "配置文件編輯器的高級設定",
                display_config_key: {
                    _title: "顯示配置項鍵名",
                    _description: "在配置項描述下方顯示鍵名。"
                },
                display_hidden_option: {
                    _title: "顯示隱藏選項",
                    _description: "顯示一些因特定條件下不可用的或實驗性的選項。"
                },
                speech_synthesis_voices_maximum: {
                    _title: "講述人語音資源列表最大顯示數量",
                    _description: "在某些操作系統中可能會列出大量項目從而影響渲染性能。<br>設為 -1 則不設上限。"
                }
            },
            performance: {
                _title: "性能",
                _description: "調整 Echo-Live 的性能優化細節",
                foreach_text_style_by_message_data: {
                    _title: "基於消息數據遍歷文本樣式",
                    _description: "默認情況下 Echo-Live 會在解析消息格式時遍歷整個文本樣式註冊表，這使得解析順序是固定的而不會產生衝突。然而如果文本樣式註冊表中有大量註冊數據，將會略微影響性能。<br>啟用此配置項後，Echo-Live 會基於消息格式中已有的字段來遍歷文本樣式，但這會導致字段順序變得敏感，靠後的字段會覆蓋之前字段的效果。"
                },
                row_search_threshold: {
                    _title: "橫向搜索觸發閾值",
                    _description: "默認情況下數據檢索算法採用垂直搜索，在條件較少時可以優化檢索效率。但如果條件數量遠高於數據量，檢索效率將會降低。<br>當數據量和條件量的比值低於此閾值時，將會觸發橫向搜索，以降低大量條件帶來的性能影響。<br>不過，您真的有這麼做的需求嗎？"
                }
            },
            device: {
                _title: "硬件設備",
                _description: "配置 Echo-Live 調用的硬件設備",
                enable: {
                    _title: "啟用硬件設備控制",
                    _description: "允許 Echo-Live 調用一些硬件設備以提供更好的操作體驗。例如震動馬達，這將用於在移動設備上提供觸覺反饋。"
                }
            },
            obs_api: {
                _title: "OBS API",
                _description: "配置前台頁面對 OBS API 的運用",
                allow_scene_name_set_attribute: {
                    _title: "允許場景名稱控制頁面屬性",
                    _description: "通過在 OBS 場景名稱末尾寫入像 <code aria-label='“左方括號、color、等於號、dark、右方括號”'>[color=dark]</code> 這樣的鍵值對來更改頁面屬性，以便於在不同的場景中應用不同的樣式。<br>要使用此功能，對應的瀏覽器源的頁面權限應至少為“用戶資訊的讀取權限”。"
                },
                echolive_mini_size_coefficient: {
                    _title: "對話框迷你尺寸計算系數",
                    _description: "通過在 OBS 場景名稱末尾寫入 <code aria-label='“左方括號、mini、右方括號”'>[mini]</code> 即可啓用對話框的迷你尺寸，迷你尺寸僅在部分主題中可用。<br>係數取值範圍為 0.3 ~ 2，迷你尺寸的寬度計算公式為：<code aria-label='場景高度乘以係數所得的值與場景寬度取最小值。'>min(場景高度 × 係數, 場景寬度)</code><br>要使用此功能，對應的瀏覽器源的頁面權限應至少為“用户資訊的讀取權限”。"
                }
            }
        },
        extension: {
            _title: "擴展管理器",
            _description: "管理擴展包",
        },
        about: {
            _title: "關於",
            _description: "軟件資訊",
            about_echolive: "關於 Echo-Live",
            accessibility: "無障礙使用指南",
            bug_tracker: "漏洞追蹤",
            community: "社區服務",
            copyright: "授權協議與聲明",
            document: "幫助文檔",
            feedback: "建議反饋",
            github: "GitHub 項目倉庫",
            license: "開源許可證",
            releases: "版本列表",
            security: "安全政策",
            security_advisory_new: "報告安全漏洞",
            social_media: "社交媒體",
            user_guide: "用戶指南",
            debug: {
                title: "調試選項",
                console_local_storage: "輸出：Local Storage",
                console_registry: "輸出：註冊表"
            }
        }
    },
    echolive: {
        system_message: "系統消息",
        shutdown: "Echo-Live 因收到 shutdown 命令已停止運行，需要重新啟動請刷新此頁面。",
        shutdown_reason: "Echo-Live 因收到 shutdown 命令已停止運行，原因為“{reason}”，需要重新啟動請刷新此頁面。"
    },
    editor: {
        controller_title: "{title} [{shortcut}]",
        client_state: {
            active: "啟動",
            none: "未加入",
            sleep: "休眠"
        },
        client_target: {
            none: "無",
            not: "已排除",
            yes: "已選中"
        },
        client_state_panel: {
            targeted: "（僅限定向）",
            tip: "客戶端狀態：{client}；\nEcho 狀態：{echo}；\n標記狀態：{target}{targeted}；\n右鍵點擊此處可標記目標。",
            tip_more_messages: "客戶端狀態：{client}；\nEcho 狀態：{echo}；\n標記狀態：{target}{targeted}；\n點擊此處可打印下一條消息。"
        },
        echo_state: {
            play: "打印中",
            ready: "就緒",
            stop: "停止"
        },
        emoji: {
            select: "表情包"
        },
        form: {
            text_length: "{n} 字符",
            aria_label: {
                log_box: "這裏是日誌列表，如果您聽到了這句話，請注意，這裏的閱讀體驗可能會很差。"
            },
            description: {
                formatting_code_example_1: "@b - 粗體，@i - 斜體，@u - 下劃線，@s - 刪除線，@r - 清除格式",
                formatting_code_example_2: "示例：這裏沒有格式。@b這裏有粗體。@i這裏有粗體和斜體。@r這裏沒有格式。@[#66ccff]這是藍色。",
                formatting_code_example_3: "點此閱讀關於快速格式化代碼的指南",
                output_after: "在輸出內容之後插入尾部內容",
                output_before: "在輸出內容之前插入頭部內容",
                print_speed: "每個打印循環的延遲時間（毫秒），默認為 30。數字越大，耗時越長。中日韓字符延遲 × 2。",
                print_speed_custom: "每個打印循環的延遲時間（毫秒），默認為 30，您的默認配置為 {value}。數字越大，耗時越長。中日韓字符延遲 × 2。",
                quote: "自動在每一句話開頭和結尾添加引用符號，Echo Live 會為一些引用符號自動縮進。",
                sent_clear: "消息發送後使用此模板內容替換內容文本框。可以使用佔位符 <code aria-label='“兩對花括號包裹一個管道符”'>{{\\|}}</code> 來指定光標位置。",
                split_message_example_1: "每一行視為一條消息，組成消息隊列，可以依次打印。",
                split_message_example_2: "當開啟對話框狀態儀錶板時，可以點擊對應的對話框按鈕打印下一條消息。",
                open_settings: "打開配置文件編輯器"
            },
            label: {
                advanced_function: "高級功能",
                character: "說話人",
                content: "內容",
                live_client_state: "對話框狀態",
                output_after: "尾部內容",
                output_before: "頭部內容",
                output_content: "輸出內容",
                print_speed: "打印速度",
                quote: "引用符號",
                quote_after: "結尾",
                quote_before: "開頭",
                sent_clear: "發送後重置內容",
                sent_clear_input: "模板",
                split_message: "多行文本分割為消息隊列",
                startup_parameter: "啟動參數",
                statistic: "統計資訊",
                statistic_view: "查看統計資訊",
                statistic_export: "導出統計資訊",
                use_formatting_code: "使用快速格式化代碼"
            },
            placeholder: {
                commander: "命令控制台"
            }
        },
        format: {
            bold: "粗體",
            clear: "清除格式",
            color: "文本顏色",
            emoji: "表情",
            font_size_decrease: "減小字號",
            font_size_increase: "增大字號",
            image: "插入圖片",
            italic: "斜體",
            underline: "下劃線",
            strikethrough: "刪除線",
            sub: "下標",
            super: "上標"
        },
        history: {
            clear: "清空歷史記錄",
            clear_confirm: "確認清空",
            messages_more: "... 等 {n} 條消息",
            resent_at: "（於 {time} 再次發送）"
        },
        image_popups: {
            button: {
                delete_all_images: "删除所有图片"
            },
            label: {
                image_margin: "外邊距",
                image_rendering: "重採樣",
                image_size_max: "最大圖片尺寸",
                image_size_min: "最小圖片尺寸",
                set_image_parameter: "設置圖片屬性"
            },
            option: {
                image_rendering: {
                    auto: "自動",
                    pixelated: "最鄰近"
                }
            },
            tabpage: {
                file: {
                    title: "導入文件",
                    description: "直接導入圖片文件"
                },
                url: {
                    title: "導入地址",
                    description: "導入 URL 地址"
                },
                images: {
                    title: "圖庫",
                    description: "已緩存的圖片"
                }
            }
        },
        log: {
            index: "日誌",
            welcome: "歡迎使用 Echo-Live！如需查閱幫助文檔，請見：https://sheep-realms.github.io/Echo-Live-Doc/",
            accessibility: {
                type: {
                    dbug: "調試：",
                    done: "完成：",
                    erro: "錯誤：",
                    info: "資訊：",
                    tips: "提示：",
                    warn: "警告："
                }
            },
            broadcast: {
                close: "{client} 離開廣播頻道，識別名：{name}",
                echo_next: "收到來自其他服務端的命令：打印下一條消息。",
                echo_next_from_self_to_target: "已命令 {name} 打印下一條消息。",
                editor_websocket_connect_close: "編輯器與 WebSocket 伺服器 {url} 連接中斷。",
                editor_websocket_connect_error: "編輯器與 WebSocket 伺服器 {url} 連接出錯，進行第 {n} 次重連。",
                editor_websocket_connect_error_retry_failed: "編輯器與 WebSocket 伺服器 {url} 連接出錯，重連次數超出限制。",
                editor_websocket_connect_open: "編輯器與 WebSocket 伺服器 {url} 連接成功，編輯器 UUID：{uuid}",
                editor_websocket_message_error: "編輯器解析 Websocket 伺服器消息時出錯。",
                hello: "{client} 進入廣播頻道，識別名：{name}",
                hello_hidden: "{client} 進入廣播頻道，已休眠，識別名：{name}",
                hello_reply: "{client} 響應了廣播，識別名：{name}",
                hello_reply_hidden: "{client} 響應了廣播，已休眠，識別名：{name}",
                hello_to_server: "{client} 已向 Websocket 伺服器發送 HELLO 消息，識別名：{name}",
                message_data_third: "收到來自其他服務端的消息數據：{message}",
                page_hidden: "{client} 因不可見已休眠，識別名：{name}",
                page_visible: "{client} 已喚醒，識別名：{name}",
                ping_server: "有其他服務端加入頻道，識別名：{name}",
                ping_server_custom_name: "有其他服務端加入頻道，識別名：{name}（{uuid}）",
                set_theme_style_url: "收到來自其他服務端的命令：設置主題樣式文件 URL 為 {url}",
                set_theme: "收到來自其他服務端的命令：設置主題為 {name}",
                shutdown: "收到來自其他服務端的命令：立即停止。",
                shutdown_reason: "收到來自其他服務端的命令：立即停止。原因為：${reason}",
                websocket_close: "收到來自其他服務端的命令：關閉 Websocket 連接。此命令將阻止嘗試重連。"
            },
            broadcast_launch: {
                disable: "未開啟廣播模式，無日誌顯示。",
                done: "廣播模式已開啟：{channel}",
                user_agent_check: "編輯器已正確安裝在 OBS 中！",
                user_agent_check_websocket: "編輯器已啟用 WebSocket 連接！",
                user_agent_error: "您似乎並未正確在 OBS 中安裝此編輯器，詳見：https://sheep-realms.github.io/Echo-Live-Doc/main/how-to-use/",
            },
            error: {
                name_duplicate: "識別名 {name} 發生衝突，{uuid} 已被踢出廣播頻道。如果您有使用重複識別名的需要，請將配置項 advanced.broadcast.allow_name_duplicate 設為 true。",
                websocket_error: "{client} Websocket 連接 {url} 出錯，進行第 {n} 次重連，識別名：{name}",
                websocket_error_retry_failed: "{client} Websocket 連接 {url} 出錯，重連次數超出限制，識別名：{name}",
                websocket_message_error: "{client} Websocket 接收到的消息解析出錯，識別名：{name}",
                unknown_error_in_client: "{client} 發生未捕獲的錯誤：<br>{msg}<br>來源：{source}<br>行列：{line}:{col}<br>識別名：{name}",
                unknown_error_in_editor: "編輯器發生未捕獲的錯誤：{msg}<br>來源：{source}<br>行列：{line}:{col}"
            },
            message: {
                empty: "未輸入內容，未發送任何消息。",
                empty_data: "消息內容無有效數據，未發送任何消息。",
                empty_messages: "發送的消息中沒有消息隊列，這是一個錯誤的消息格式。雖然這麼操作似乎不會引發嚴重問題，但不建議這麼操作。",
                illegal: "發送的消息格式存在錯誤。詳見幫助文檔：https://sheep-realms.github.io/Echo-Live-Doc/message/",
                resent: "已再次發送歷史消息。",
                sent: "已發送消息：{msg}",
                sent_custom: "已發送自定義消息：{msg}",
                sent_custom_multi: "已發送 {n} 條自定義消息，首條消息為：{msg}",
                target: {
                    none: "[ ] 已取消標記：{name}",
                    not: "[-] 已標記排除：{name}",
                    yes: "[+] 已標記選中：{name}"
                }
            },
            tip: {
                unknown_error: "看來您可能遇到了一些問題。如果您確實覺得有甚麼不對路，請複製此日誌內容反饋給開發者，並詳細描述復現過程。"
            },
            warn: {
                no_client: "沒有客戶端響應，請檢查您是否正確打開或安裝了 Echo-Live。如果您的操作正確，則可能是因為 OBS 中所有源均處於不可見狀態。"
            }
        },
        palette: {
            index: "拾色器",
            empty: "我操？！你在幹甚麼？我放在這裏那麼大一個調色板呢？還好我技高一籌給你兜住了！",
            select: "色板庫",
            accessibility: {
                tip: "需要無障礙使用幫助嗎？"
            },
            diff_dashboard: {
                index: "對比度測試面板",
                background_color: "背景色",
                foreground_color: "前景色",
                not_applicable: "不適用",
                result: {
                    contrast: "對比度參考閾值",
                    wcag_aa: "WCAG AA",
                    wcag_aaa: "WCAG AAA"
                },
                state: {
                    ok: "{name} 測試通過",
                    fail: "{name} 測試失敗"
                }
            },
            label: {
                title_after: "{title} - {after}",
                recently: "最近使用",
                common: {
                    after: {
                        deep: "深色",
                        default: "默認",
                        light: "淺色",
                        lighter: "更淺",
                        lightest: "最淺",
                        middle: "適中"
                    },
                    color: {
                        amber: "琥珀色 | 琥珀色 {value}",
                        aqua: "水藍色 | 水藍色 {value}",
                        cyan: "青色 | 青色 {value}",
                        black: "黑色 | 黑色 {value}",
                        blue: "藍色 | 藍色 {value}",
                        blue_gray: "藍灰色 | 藍灰色 {value}",
                        brown: "棕色 | 棕色 {value}",
                        deep_aqua: "暗水藍色 | 暗水藍色 {value}",
                        deep_blue: "深藍色 | 深藍色 {value}",
                        deep_gray: "深灰色 | 深灰色 {value}",
                        deep_green: "深綠色 | 深綠色 {value}",
                        deep_orange: "暗橙色 | 暗橙色 {value}",
                        deep_purple: "深紫色 | 深紫色 {value}",
                        deep_red: "深紅色 | 深紅色 {value}",
                        deep_yellow: "深黃色 | 深黃色 {value}",
                        gold: "金色 | 金色 {value}",
                        gray: "灰色 | 灰色 {value}",
                        green: "綠色 | 綠色 {value}",
                        light_aqua: "亮水藍色 | 亮水藍色 {value}",
                        light_blue: "淡藍色 | 淡藍色 {value}",
                        light_gray: "淡灰色 | 淡灰色 {value}",
                        light_green: "淡綠色 | 淡綠色 {value}",
                        light_purple: "淡紫色 | 淡紫色 {value}",
                        light_orange: "亮橙色 | 亮橙色 {value}",
                        light_red: "淡紅色 | 淡紅色 {value}",
                        light_yellow: "淡黃色 | 淡黃色 {value}",
                        lime: "黃綠色 | 黃綠色 {value}",
                        indigo: "靛藍色 | 靛藍色 {value}",
                        magenta: "紫紅色 | 紫紅色 {value}",
                        orange: "橙色 | 橙色 {value}",
                        pink: "粉紅色 | 粉紅色 {value}",
                        purple: "紫色 | 紫色 {value}",
                        red: "紅色 | 紅色 {value}",
                        silver: "銀色 | 銀色 {value}",
                        sky: "天藍色 | 天藍色 {value}",
                        teal: "藍綠色 | 藍綠色 {value}",
                        white: "白色 | 白色 {value}",
                        violet: "藍紫色 | 藍紫色 {value}",
                        yellow: "黃色 | 黃色 {value}"
                    },
                    functional_color: {
                        danger: "危險 | 危險 {value}",
                        error: "錯誤 | 錯誤 {value}",
                        general: "通用 | 通用 {value}",
                        link: "鏈接 | 鏈接 {value}",
                        safe: "安全 | 安全 {value}",
                        success: "成功 | 成功 {value}",
                        warning: "警告 | 警告 {value}",
                    },
                    group: {
                        functional_color: "功能色",
                        neutral_color: "中性色"
                    }
                },
                ant_design: {
                    title: "Ant Design",
                    color: {
                        blue: "拂曉藍 {value}",
                        cyan: "明青 {value}",
                        geek_blue: "極客藍 {value}",
                        gold: "金盞花 {value}",
                        green: "極光綠 {value}",
                        lime: "青檸 {value}",
                        magenta: "洋紅 {value}",
                        orange: "日暮 {value}",
                        purple: "醬紫 {value}",
                        red: "薄暮 {value}",
                        volcano: "火山 {value}",
                        yellow: "日出 {value}"
                    },
                    group: {
                        blue: "Daybreak Blue / 拂曉藍",
                        cyan: "Cyan / 明青",
                        geek_blue: "Geek Blue / 極客藍",
                        gold: "Calendula Gold / 金盞花",
                        green: "Polar Green / 極光綠",
                        lime: "Lime / 青檸",
                        magenta: "Magenta / 法式洋紅",
                        orange: "Sunset Orange / 日暮",
                        purple: "Golden Purple / 醬紫",
                        red: "Dust Red / 薄暮",
                        volcano: "Volcano / 火山",
                        yellow: "Sunrise Yellow / 日出"
                    }
                },
                custom_class: {
                    title: "高級樣式",
                    style: {
                        bounce: "彈跳",
                        gradient_aqua_splash: "海洋巨星",
                        gradient_perfect_blue: "宇宙之眼",
                        gradient_dusty_grass: "固沙草原",
                        gradient_fly_high: "掙脫引力",
                        gradient_heavy_rain: "傾盆大雨",
                        gradient_juicy_peach: "多汁蜜桃",
                        gradient_mountain_rock: "築山之岩",
                        gradient_night_fade: "暮色銀河",
                        gradient_premium_dark: "高級深灰",
                        gradient_red_salvation: "碎空遠星",
                        gradient_salt_mountain: "地中之鹽",
                        gradient_spring_warmth: "暖陽春日",
                        gradient_sunny_morning: "明媚早晨",
                        gradient_winter_neva: "冰天雪地",
                        jitter: "抖動",
                        laugh: "哈哈大笑",
                        orbit_1: "木星軌道",
                        orbit_2: "地球軌道",
                        orbit_3: "月球軌道",
                        pulse_1: "低速脈動",
                        pulse_2: "中速脈動",
                        pulse_3: "高速脈動",
                        rainbow: "彩虹",
                        roll_down: "旋轉倒置",
                        shine_copper: "銅色掃光",
                        shine_gold: "金色掃光",
                        shine_metal: "黑色掃光",
                        shine_sliver: "銀色掃光",
                        sway: "搖擺",
                        wave_1: "微波起伏",
                        wave_2: "波濤洶湧",
                        wave_3: "驚濤駭浪"
                    },
                    group: {
                        colorful: "多彩漸變",
                        funny: "搞笑搞怪"
                    }
                },
                material: {
                    title: "Material Design"
                },
                minecraft: {
                    title: "Minecraft",
                    color: {
                        material_amethyst: "紫水晶質",
                        material_copper: "銅質",
                        material_diamond: "鑽石質",
                        material_emerald: "綠寶石質",
                        material_gold: "金質",
                        material_iron: "鐵質",
                        material_lapis: "青金石質",
                        material_netherite: "地獄合金質",
                        material_quartz: "石英質",
                        material_redstone: "紅石質",
                        material_resin: "樹脂質",
                    },
                    group: {
                        material: "材質顔色",
                        text: "文本顔色"
                    }
                },
                tailwindcss: {
                    title: "Tailwind CSS",
                    color: {
                        emerald: "綠寶石色 {value}",
                        neutral: "中性色",
                        rose: "玫瑰色 {value}",
                        slate: "暗藍灰色",
                        stone: "石頭",
                        zinc: "金屬"
                    },
                    group: {
                        weight: "深度 {value}"
                    }
                }
            }
        },
        tabpage: {
            broadcast: {
                title: "廣播",
                description: "廣播控制 [alt+5]"
            },
            config: {
                title: "配置",
                description: "編輯配置 [alt+2]"
            },
            editor: {
                title: "編輯器",
                description: "文本編輯器 [alt+1]"
            },
            history: {
                title: "歷史記錄",
                description: "已發送消息的列表"
            },
            log: {
                title: "日誌",
                description: "運行日誌 [alt+4]"
            },
            output: {
                title: "輸出",
                description: "輸出代碼 [alt+3]"
            },
            output_content: {
                title: "輸出內容",
                description: "編輯導出代碼和發送消息"
            }
        },
        tip: {
            hot_key_textarea_quick_send: "當焦點在此文本框中時，可以按下 Ctrl + Enter 快速發送",
            hot_key_textarea_quick_send_on_enter: "當焦點在此文本框中時，可以按下 Enter 快速發送",
            press_key_to_next_page: "按下 {key} 鍵向後翻頁",
            press_key_to_prev_page: "按下 {key} 鍵向前翻頁"
        }
    },
    effect: {
        print: {
            blur_in: "聚焦",
            fade_in: "淡入",
            move_in_down: "從下方移入",
            move_in_up: "從上方移入",
            none: "無",
            zoom_in_inside: "放大進入",
            zoom_in_outside: "縮小進入"
        }
    },
    emoji: {
        emoji: {
            title: 'Emoji',
            group: {
                animal: "動物",
                emotion: "情感",
                food: "食物",
                gesture: "手勢",
                nature: "森羅萬象"
            }
        },
        sheep_realms: {
            other: {
                title: "綿羊的大表情",
                emoji: {
                    ahwu: "啊嗚",
                    be_careful_of_sheep: "當心綿羊",
                    dame: "禁止",
                    danger: "危",
                    eating_potato_chips: "吃薯片",
                    haaaa: "哈氣",
                    nani: "問號",
                    orz: "累趴",
                    please_wear_sailor_suit: "請穿水手服",
                    shame: "臉紅",
                    sofa: "大佬躺姿",
                    ze: "不爽"
                }
            },
            pixel_head: {
                title: "綿羊的像素頭像",
                emoji: {
                    angry: "生氣",
                    bathe: "洗澡",
                    black_stripe: "不願透露姓名的綿羊女士",
                    box_gear: "盒精裝備",
                    chaos: "混亂",
                    ciallo: "Ciallo~",
                    click: "戳一下",
                    close_eyes: "閉眼",
                    cry: "哭了",
                    default: "注視",
                    doubt: "疑問",
                    doubt_reverse: "顛倒疑問",
                    elec: "觸電",
                    elec2: "發電",
                    exciting: "興奮",
                    fear: "害怕",
                    glowing_glasses: "眼鏡發光",
                    haaaa: "哈氣",
                    hammer: "錘一下",
                    happy: "開心",
                    heart: "愛心",
                    hehe: "流汗",
                    loading: "加載",
                    magnifier: "放大鏡",
                    missingno: "查無此羊",
                    no: "不行",
                    objection: "異議",
                    pants: "藍白胖次",
                    phone: "打電話",
                    pistol: "手槍",
                    pot_me: "鐵鍋燉自己",
                    respirator: "口罩",
                    sailor_suit: "水手服",
                    sex: "發情",
                    shock: "警覺",
                    shy: "害羞",
                    sleep: "睡覺",
                    stone: "石化",
                    sunglasses: "墨鏡",
                    tnt: "TNT",
                    transparent: "透明",
                    unwelcome: "頭套",
                    very_angry: "氣到冒煙",
                    vomit: "嘔吐",
                    wall: "偷看",
                    water: "澆水",
                    waterfall: "瀑布",
                    waterfall_end: "接水",
                    waterfall_start: "口若懸河",
                    watermelon: "吃瓜",
                    yes: "可以"
                }
            }
        },
        material: {
            icon: {
                title: "Material Design Icons",
                author: {
                    pictogrammers: "Pictogrammers 社區貢獻者"
                },
                emoji: {
                    alert: "警告",
                    arrow_down: "向下箭頭",
                    arrow_left: "向左箭頭",
                    arrow_right: "向右箭頭",
                    arrow_up: "向上箭頭",
                    baguette: "長棍麪包",
                    beer: "飲料",
                    bell: "鈴鐺",
                    bottle_soda_classic: "汽水",
                    brush: "筆刷",
                    cactus: "仙人掌",
                    cake: "生日蛋糕",
                    cancel: "禁止",
                    candy: "糖果",
                    cat: "貓",
                    chat_processing: "聊天氣泡",
                    check: "正確",
                    close: "錯誤",
                    cloud: "雲",
                    coffee: "咖啡",
                    cog: "齒輪",
                    content_save: "軟盤",
                    cookie: "曲奇",
                    cow: "牛",
                    creation: "閃光",
                    delete: "垃圾桶",
                    dog: "狗",
                    dolphin: "海豚",
                    duck: "鴨子",
                    earth: "地球",
                    egg_fried: "煎蛋",
                    elephant: "大象",
                    emoticon: "笑",
                    emoticon_angry: "生氣",
                    emoticon_confused: "困惑",
                    emoticon_cool: "酷",
                    emoticon_cry: "哭",
                    emoticon_dead: "死亡",
                    emoticon_devil: "惡魔",
                    emoticon_excited: "興奮",
                    emoticon_frown: "皺眉",
                    emoticon_happy: "開心",
                    emoticon_kiss: "親嘴",
                    emoticon_lol: "笑哭",
                    emoticon_neutral: "平靜",
                    emoticon_sad: "傷心",
                    emoticon_tongue: "吐舌",
                    emoticon_wink: "眨眼",
                    fire: "火焰",
                    fish: "魚",
                    flag: "旗幟",
                    flower: "花",
                    food: "漢堡套餐",
                    food_apple: "蘋果",
                    food_drumstick: "雞腿",
                    food_hot_dog: "熱狗",
                    food_steak: "牛排",
                    forest: "森林",
                    format_paint: "滾筒刷",
                    french_fries: "薯條",
                    fruit_citrus: "檸檬",
                    fruit_pineapple: "菠蘿",
                    fruit_watermelon: "西瓜",
                    glass_cocktail: "雞尾酒",
                    glass_mug_variant: "啤酒",
                    grass: "草",
                    hamburger: "漢堡",
                    handshake: "握手",
                    hands_pray: "合掌",
                    hand_clap: "拍手",
                    hand_front_left: "左手掌",
                    hand_front_right: "右手掌",
                    hand_okay: "OK",
                    hand_peace: "V字手",
                    hand_pointing_down: "指下方",
                    hand_pointing_left: "指左側",
                    hand_pointing_right: "指右側",
                    hand_pointing_up: "指上方",
                    hand_wash: "洗手液",
                    hand_water: "洗手",
                    hand_wave: "招手",
                    heart: "愛心",
                    heart_broken: "心碎",
                    horse: "馬",
                    ice_cream: "冰淇淋",
                    jellyfish: "水母",
                    leaf: "葉子",
                    lightning_bolt: "閃電",
                    magnify: "放大鏡",
                    microphone: "麥克風",
                    mushroom: "蘑菇",
                    palette: "調色盤",
                    pause: "暫停",
                    paw: "動物腳印",
                    piano: "鋼琴",
                    pig_variant: "豬",
                    pine_tree: "樹",
                    pizza: "披薩",
                    play: "播放",
                    pot_steam: "湯",
                    rabbit: "兔子",
                    refresh: "刷新",
                    rodent: "老鼠",
                    seed: "種子",
                    send: "紙飛機",
                    sheep: "綿羊",
                    snake: "蛇",
                    snowflake: "雪花",
                    spray: "噴漆",
                    sprout: "幼苗",
                    stop: "停止",
                    tea: "茶",
                    terrain: "山",
                    test_tube: "試管",
                    thumb_up: "贊",
                    thumb_down: "踩",
                    tortoise: "烏龜",
                    tsunami: "海嘯",
                    volcano: "火山",
                    volume_high: "揚聲器",
                    water: "水滴",
                    weather_hurricane: "颶風",
                    weather_night: "月亮",
                    weather_pouring: "雨",
                    weather_tornado: "龍捲風",
                    weather_windy: "風",
                    wheelchair_accessibility: "輪椅",
                    white_balance_sunny: "太陽"
                },  
                group: {
                    animal: "動物",
                    emoticon: "表情",
                    food: "食物",
                    gesture: "手勢",
                    item: "物品",
                    nature: "自然",
                    symbol: "符號"
                }
            },
        }
    },
    extension_manager: {
        label: {
            feature_flag: "特性",
            localization_patch: "本地化補丁",
            register_hook: "註冊器 Hook"
        },
        msgbox: {
            flag_my_data_is_too_large: "由於該擴展聲明了特性“my_data_is_too_large”，為避免性能問題無法預覽此擴展的數據更改。如需瞭解其數據更改請檢查其擴展文件。"
        }
    },
    file: {
        name: "文件名",
        last_modified_date: "最後修改時間",
        size: "文件大小",
        checker: {
            data_url_unavailable: "Data URL 和相對地址不可用",
            default_file_loaded: "默認路徑中的配置文件已載入",
            empry: "未載入文件",
            state: {
                error: "錯誤",
                exception: "異常",
                future: "新版",
                loaded: "已載入",
                update: "舊版"
            }
        },
        dropper: {
            title: "文件選擇器",
            drop_file_but_file_text: "您覺得您很幽默嗎？",
            drop_file_but_file_text_target: "文件",
            drop_file_cancel: "不放算了，哼！",
            drop_file_cancel_many: "一位用戶反覆拖拽文件，這是他的程序發生的變化",
            drop_file_long_time: "你怎麼還不放手？",
            drop_file_now: "鬆開鼠標拖放文件",
            please_click: "點擊此處選擇文件",
            please_drop_file: "在這裏拖放文件或點擊此處選擇文件",
            please_drop_file_keyboard: "當焦點在此處時，您也可以按下 Enter 或空格鍵選擇文件",
            dialog: {
                many_file: {
                    title: "太多了",
                    description: "處理不了那麼多文件，請一個一個來。"
                },
                not_file: {
                    title: "這不是文件",
                    description: "您拖了個什麼玩意兒進來？"
                },
                selected: {
                    title: "已選擇文件",
                    description: "文件名：{name}",
                    import_image: "插入圖片"
                },
                type_error: {
                    title: "文件類型錯誤",
                    description: "這似乎並不是我們想要的文件。"
                },
                use_chrome: {
                    title: "建議您使用最新版 Chrome 瀏覽器",
                    description: "此頁面使用了一些最新技術，您的瀏覽器可能無法支持部分功能。<br>當然您也可以試試 Edge 瀏覽器。",
                    goto: "獲取 Chrome"
                }
            }
        },
        picker: {
            config: "配置文件",
            image: "圖片"
        }
    },
    font_weight: {
        bold: "粗體",
        inherit: "繼承默認值",
        normal: "適中",
        "100": "淡體",
        "200": "特細",
        "300": "細體",
        "350": "次細",
        "400": "標準",
        "500": "適中",
        "600": "次粗",
        "700": "粗體",
        "800": "特粗",
        "900": "濃體",
        "950": "特濃"
    },
    help: {
        easter_egg: {
            previous: "你就是想跟我反着干，對吧？",
            previous_is_first_step: "別退了！已經到頭了！"
        },
        popover: {
            done: "完成",
            next: "繼續 →",
            prev: "← 後退",
            progress: "{{current}} / {{total}}"
        },
        step: {
            editor_overview: {
                s1: {
                    title: "歡迎使用 Echo-Live！",
                    description: "接下來我們將進入關於編輯器的新手引導。<br>如果您不方便使用鼠標，可以使用方向鍵 <kbd>→</kbd> 前往下一個步驟，也可以按 <kbd>Esc</kbd> 鍵退出引導。"
                },
                s2: {
                    title: "我們只能一路向前",
                    description: "雖然我把後退按鈕刪了，但你還是可以通過方向鍵來後退。為了引導的正常進行，請不要後退，也不要亂點高亮框內的東西。求求您千萬不要！"
                },
                s3: {
                    title: "說話人",
                    description: "這裏填入需要在對話框中顯示的說話人，如果不需要則可以留空。",
                    input: "追音"
                },
                s4: {
                    title: "消息內容",
                    description: "這裏填入在對話框中顯示的消息，消息將會使用打印動畫逐字輸出內容。",
                    input: "你好，世界！"
                },
                s5: {
                    title: "快速格式化代碼",
                    description: "如果想要更豐富的文本樣式，可以在這裏啟用快速格式化代碼。"
                },
                s6: {
                    title: "工具欄",
                    description: "啟用快速格式化代碼後，您可以點擊這些按鈕插入快速格式化代碼。"
                },
                s7: {
                    title: "插入代碼",
                    description: "點擊工具欄中的按鈕，就能在光標處插入對應的代碼。",
                    input: "@b你好，世界！"
                },
                s8: {
                    title: "顏色選擇器",
                    description: "您可以在這裏選擇文本顏色，點擊色塊就能在光標處插入對應的顏色代碼。"
                },
                s9: {
                    title: "色板",
                    description: "不喜歡這些顏色？這裏有多種色板供您選擇。"
                },
                s10: {
                    title: "插入顏色",
                    description: "現在，我們已經成功插入了顏色！",
                    input: "@b你好，@[#1890ff]世界！"
                },
                s11: {
                    title: "關於快速格式化代碼",
                    description: "請注意，快速格式化代碼會影響其後所有文本的樣式，並且是可以疊加的。直到遇到 @r，這會清空所有樣式。"
                },
                s12: {
                    title: "圖片選擇器",
                    description: "您還可以在消息中插入圖片。可以直接導入文件，這會打開一個系統的文件選擇器，也可以通過 URL 地址導入文件。"
                },
                s13: {
                    title: "圖庫",
                    description: "您使用過的圖片會保存在這裏，即使您刷新網頁之後也依舊存在。"
                },
                s14: {
                    title: "輸出消息",
                    description: "當您編寫好消息後，就可以在這裏點擊按鈕輸出消息了。如果您啟用了廣播模式，您可以在這裏直接發送消息。"
                },
                s15: {
                    title: "導航欄",
                    description: "接下來我們來看看別的東西。"
                },
                s16: {
                    title: "輸出標籤頁",
                    description: "當您在編輯器中點擊了輸出按鈕時，消息的代碼會輸出到此處。"
                },
                s17: {
                    title: "自定義消息",
                    description: "如果您啟用了廣播模式，您可以在這裏直接發送消息，這意味着您可以發送功能更豐富的自定義消息。"
                },
                s18: {
                    title: "日誌標籤頁",
                    description: "在日誌標籤頁中，您可以看到廣播模式下廣播系統的運行日誌。"
                },
                s19: {
                    title: "通知",
                    description: "此刻冒出來的是通知消息，一些需要您留意的通知會出現在此處。",
                    notice: "您好！"
                },
                s20: {
                    title: "新人引導結束",
                    description: "再次感謝您使用 Echo-Live！如果您還有疑問，可以閱讀<a class='fh-link' href='https://sheep-realms.github.io/Echo-Live-Doc/' target='_blank'>幫助文檔</a>或諮詢開發者。"
                }
            },
            settings_overview: {
                s1: {
                    title: "歡迎使用 Echo-Live！",
                    description: "接下來我們將進入關於配置文件編輯器的新手引導。<br>如果您不方便使用鼠標，可以使用方向鍵 <kbd>→</kbd> 前往下一個步驟，也可以按 <kbd>Esc</kbd> 鍵退出引導。"
                },
                s2: {
                    title: "我們只能一路向前",
                    description: "雖然我把後退按鈕刪了，但你還是可以通過方向鍵來後退。為了引導的正常進行，請不要後退，也不要亂點高亮框內的東西。求求您千萬不要！"
                },
                s3: {
                    title: "導航欄",
                    description: "如你所見，配置文件編輯器的使用過程可以分為這三個步驟。"
                },
                s4: {
                    title: "導入",
                    description: "先來看看導入這個步驟。"
                },
                s5: {
                    title: "導入和升級配置文件",
                    description: "你可以點擊此處或將文件拖進這裏來導入配置文件。如果您導入了舊版配置文件，可以在這裏自動升級。"
                },
                s6: {
                    title: "文件資訊",
                    description: "這裏是當前所選中的文件的資訊，包括文件名、尺寸、最後更改時間。"
                },
                s7: {
                    title: "編輯",
                    description: "導入完成後，我們應該來編輯配置文件了。"
                },
                s8: {
                    title: "分類",
                    description: "這裏是配置文件項目的分類。"
                },
                s9: {
                    title: "配置項",
                    description: "這是其中一條配置項。您可以在這裏閱讀關於此配置項的描述，並嘗試更改配置值。"
                },
                s10: {
                    title: "更改配置",
                    description: "當您更改了配置後，對應的配置標題會顯示一個紅色星號，代表其已更改但未保存。"
                },
                s11: {
                    title: "保存配置",
                    description: "您可以在這裏保存或撤銷更改。<br>暫存：保存更改，但不導出文件。<br>保存：保存更改，並導出文件。"
                },
                s12: {
                    title: "導出配置文件",
                    description: "當您導出配置文件時，請將其放置在 Echo-Live 的目錄中，替換 config.js 文件。在這之後刷新網頁就可以應用最新配置。"
                },
                s13: {
                    title: "新增的配置項",
                    description: "當您導入並升級了一個舊版本的配置文件時，新增的配置項會被高亮。"
                },
                s14: {
                    title: "導出",
                    description: "來看看最後一個標籤頁。"
                },
                s15: {
                    title: "導出內容",
                    description: "其實剛剛我們已經提到過導出文件了，這裏只是為了查看和編輯導出內容，以及另存為。"
                },
                s16: {
                    title: "重新導出",
                    description: "如果你不小心搞砸了，點擊這個按鈕即可重新導出配置文件內容。"
                },
                s17: {
                    title: "可訪問性",
                    description: "另外，如果您需要調整可訪問性相關配置，可以在這裏找到。<br>如有需要，您可以<a class='fh-link' href='https://sheep-realms.github.io/Echo-Live-Doc/main/accessible/' target='_blank'>點擊此處閱讀無障礙使用指南</a>。"
                },
                s18: {
                    title: "新人引導結束",
                    description: "再次感謝您使用 Echo-Live！如果您還有疑問，可以閱讀<a class='fh-link' href='https://sheep-realms.github.io/Echo-Live-Doc/' target='_blank'>幫助文檔</a>或諮詢開發者。"
                }
            }
        },
        tips: {
            images_cache_note: {
                title: "注意事項",
                description: "直接導入圖片會佔用較大的存儲空間，而瀏覽器的持久化存儲空間是有限的（不到 5 MB）。<br>因此請盡可能通過 URL 地址來導入圖片。"
            }
        },
        title: {
            editor_overview: "編輯器使用指南",
            settings_overview: "配置文件編輯器使用指南"
        },
        tutorial_dialog: {
            title: "互動式引導",
            description: "您需要閲讀{title}嗎？",
            option: {
                yes: "需要",
                skip: "下次再説",
                no: "不需要"
            }
        }
    },
    live_controller: {
        all_icon: {
            title: "全量圖標"
        },
        classic: {
            title: "舊版純文本"
        },
        draw: {
            title: "畫圖"
        },
        game_hud: {
            title: "遊戲 HUD"
        },
        music_player: {
            timer: "音樂播放器"
        },
        neo_icon: {
            title: "圖標"
        },
        rpg_encounter: {
            title: "RPG 戰鬥",
            item: {
                attack: "攻擊",
                escape: "逃跑",
                hp: "HP: 100",
                item: "道具",
                magic: "魔法",
                mp: "MP: 100",
                tp: "TP: 0"
            }
        },
        taskbar: {
            title: "任務欄"
        },
        word: {
            title: "Word 文檔",
            item: {
                cite: "引用",
                design: "設計",
                email: "郵件",
                file: "文件",
                graphics: "繪圖",
                help: "幫助",
                layout: "佈局",
                insert: "插入",
                review: "審閱",
                start: "開始",
                view: "視圖"
            }
        }
    },
    live_theme: {
        bubble: {
            title: "氣泡",
            variant: {
                azure: "蔚藍",
                pink: "粉紅"
            }
        },
        glass: {
            title: "玻璃",
            variant: {
                coffee: "咖啡棕",
                blue: "湖泊藍",
                pink: "蜜桃粉",
                purple: "水晶紫",
                vertical: "直排",
                vertical_coffee: "直排-咖啡棕",
                vertical_blue: "直排-湖泊藍",
                vertical_pink: "直排-蜜桃粉",
                vertical_purple: "直排-水晶紫",
                vertical_wine_red: "直排-葡萄紅",
                wine_red: "葡萄紅"
            }
        },
        vanilla: {
            title: "原版",
            variant: {
                dark: "深色",
                dark_glass: "深色半透明",
                light_glass: "半透明"
            }
        },
        void: {
            title: "虛空",
            variant: {
                vertical: "直排",
                vertical_white: "直排-白色文本",
                white: "白色文本"
            }
        }
    },
    message_preview: {
        empty_message: "[空消息]",
        empty_username: "[未指定說話人]",
        undefined_message: "[未定義消息]"
    },
    meta_info: {
        author: "作者：{ name }",
        license: "授權協議：{ name }"
    },
    notice: {
        client_target_but_no_client: "請不要虛空索敵！",
        commander_tips: "您已打開命令控制台，點擊此處可查閱關於命令的幫助。如果您只是誤操作，請將光標置於控制台中並按 <kbd>Esc</kbd> 鍵退出。",
        config_loaded: "配置文件已載入！請注意，配置文件尚未保存。",
        config_re_output: "已重新導出配置文件內容！",
        config_saved: "配置文件已保存！請注意刷新所有頁面使新配置生效。",
        config_saving: "保存中...",
        config_saving_fail: "未授權寫入，配置文件未保存。",
        browser_zoom: "如果您不小心調整了縮放率不知道怎麼復原，請按：<kbd>Ctrl</kbd> + <kbd>0</kbd>（數字鍵）",
        browser_zoom_reset: {
            title: "漂亮的搶救！",
            message: "您已經掌握了如何操作瀏覽器縮放。請注意，<kbd>Ctrl</kbd> + <kbd>-</kbd> 和 <kbd>Ctrl</kbd> + <kbd>+</kbd> 組合鍵可以調整瀏覽器縮放，當心誤操作！"
        },
        debug_mode: "已啟用調試選項！",
        drop_file_cancel_many: "你倒是放啊！",
        extension_launch_failed: "擴展“{name}”載入失敗！",
        extension_launch_timeout: {
            title: "擴展載入出錯",
            message: "有預期載入的擴展超時未載入或未註冊，可能原因為擴展元數據錯誤、載入用時過長或未運行註冊過程。這不是正常現象，請檢查您的擴展。<br>未正確解析的擴展：{list}"
        },
        extension_name_invalid: "擴展載入錯誤：“{name}”包含不允許使用的字符。",
        extension_name_missingno: "這個擴展竟然真的叫做“missingno”？不不不這絕對不可以！",
        extension_name_too_long: "擴展載入錯誤：“{prefix}...”這個名稱太長了！名稱長度不能超過 255 個字符。",
        github_download_but_no_assets: {
            title: "讓我們開始下載...... 等一下？",
            message: "發布了新版本結果沒上傳文件？還能有這種事情？！"
        },
        images_cache_storage_fail: "圖片存儲失敗：圖片過大或已達到存儲容量上限，請清理一些圖片。您可以改用填寫圖片地址來緩解存儲負擔。",
        import_image_url_empty: "未填寫圖片 URL！",
        local_storage_cleared: "已清除本地存儲數據！",
        open_file_picker_cancel: "已取消選擇文件！",
        open_file_picker_fail: {
            title: "打開文件選擇器時發生錯誤",
            message: "這很有可能是因為您當前使用的瀏覽器不支持此功能。您還可以嘗試拖放文件，但還是建議您更換瀏覽器。"
        },
        open_settings_in_obs: "請在瀏覽器中打開 settings.html，而不是在 OBS 中！",
        unknown_error: {
            title: "發生了未捕獲的錯誤",
            message: "這應該不是甚麼意料之中的戰術性報錯，您可以將此問題反饋給開發者，並提供復現方法。"
        }
    },
    page_title: {
        character: "Echo Live 形象播放器",
        editor: "Echo Live 編輯器",
        history: "Echo Live 歷史記錄",
        live: "Echo Live",
        settings: "Echo Live 配置文件編輯器"
    },
    pip: {
        in_pip: "本窗口正是畫中畫！",
        not_support: "當前瀏覽器不支持 Document Picture-in-Picture API",
        open_pip_window: "打開畫中畫窗口",
        title: "畫中畫"
    },
    settings: {
        unknown_config_type: "暫不支持修改此配置",
        color_identification: {
            black: "黑色",
            blue: "藍色",
            brown: "棕色",
            gray: "灰色",
            green: "綠色",
            orange: "橙色",
            pink: "粉紅色",
            red: "紅色",
            violet: "紫色",
            white: "白色",
            yellow: "黃色"
        },
        config_input: {
            config_from_future: {
                title: "配置文件來自未來版本",
                description: "此配置文件來自於未來的 Echo-Live，您也許有哪裏搞錯了。<br>繼續加載可能會產生意料之外的問題。",
                load: "繼續加載"
            },
            json_parse_fail: {
                title: "無法安全讀取配置文件",
                description: "這可能是因為配置文件為早期版本，或是配置文件內容損壞。<br>如果您確定配置文件沒有問題，並且沒有被植入惡意代碼的可能，可以嘗試 “不安全讀取”。",
                unsafe_load: "不安全讀取"
            },
            in_obs: {
                title: "不要在 OBS 中打開此頁面",
                description: "這會產生一些意料之外的問題，並且您完全沒有必要將這個頁面放入 OBS 中。"
            },
            many_file: {
                title: "太多了",
                description: "處理不了那麼多文件，請一個一個來。"
            },
            no_json: {
                title: "找不到配置數據",
                description: "無法在此文件中找到配置數據。"
            },
            not_file: {
                title: "這不是文件",
                description: "您拖了個什麼玩意兒進來？"
            },
            type_error: {
                title: "文件類型錯誤",
                description: "這似乎並不是配置文件。"
            },
            unsafe_load_fail: {
                title: "無法讀取配置文件",
                description: "看來您的配置文件確實有問題，請檢查您的配置文件。"
            },
            update_config: {
                title: "配置文件需要更新",
                description: "此配置文件來自於舊版的 Echo-Live，需要更新才能使用。",
                update: "更新"
            },
            update_config_from_unknown_version: {
                title: "未知的配置文件版本",
                description: "此配置文件沒有版本號，可能來自於 1.2.7 之前的版本。<br>您可以強制升級此配置文件，但並不能保證其正常運作，不建議您繼續使用此配置文件。",
                update: "強制更新"
            }
        },
        functional_color: {
            danger: "危險",
            general: "通用",
            safe: "安全",
            special: "特殊",
            warn: "警告"
        },
        label: {
            accessibility_color_card: "參考色卡",
            accessibility_color_identification: "色彩編碼符號圖例",
            config_changed: "配置已更改",
            config_output: "導出配置內容"
        },
        msgbox: {
            accessibility: "Echo-Live 所有後台頁面均支持鍵盤訪問。<br>更多有關無障礙使用的幫助請見<a href='https://sheep-realms.github.io/Echo-Live-Doc/main/accessible/' target='_blank'>幫助文檔</a>。",
            advanced_settings: "不要隨意更改這裏的配置，除非您知道您在做甚麼。",
            character_settings: "形象播放器仍是一項實驗性功能，可能存在較多問題，未來有可能會發生重大更改，請勿過度依賴。",
            old_version_abandoned_config: "這些配置項僅在舊版本中發揮最大作用，出於兼容考慮仍然保留。它們已被新功能取代，不再能很好地發揮作用。這些配置項在未來可能會被刪除。",
            echo: {
                title: "關於 Echo",
                description: "Echo 是 Echo-Live 的內核，提供了文本滾動輸出功能。<br>它是一個工具庫，任何人都可以使用 Echo 創建自己的文本展示項目。<br>如果您有興趣了解 Echo，請見其 <a href='https://github.com/sheep-realms/Echo' target='_blank'>GitHub 倉庫</a>。"
            },
            extension: {
                title: "擴展功能已初步實現",
                description: "擴展管理器目前尚未完成，您可以通過編輯根目錄中的 extensions.js 來選擇載入哪些擴展。extensions 文件夾中已有一個示例擴展以供參考。"
            }
        },
        tabpage: {
            edit: {
                title: "編輯",
                description: "編輯配置文件 [alt+2]"
            },
            export: {
                title: "導出",
                description: "導出配置文件 [alt+3]"
            },
            import: {
                title: "導入",
                description: "導入配置文件 [alt+1]"
            }
        }
    },
    sound: {
        enhancer: "充能",
        pencil: "鉛筆",
        typewriter: "打字機",
        typewriter_loop: "打字機（隨機音效）",
        sys001: "清脆敲擊",
        sys002: "嗡嗡",
        sys003: "冒泡",
        enter: "打字機回車",
        paper: "翻頁"
    },
    statistic: {
        overview: {
            statistic_days: "統計天數"
        },
        editor: {
            message: {
                custom_code_sent_count: "自定義消息發送次數",
                last_sent: "最近一次消息發送時間",
                not_resent_count: "不包含重發的消息發送次數",
                resent_count: "消息重新發送次數",
                sent_character_average: "每條消息平均字數",
                sent_character_daily_average: "每個活動日消息平均字數",
                sent_character_total: "字符發送總數",
                sent_count: "消息發送次數",
                sent_max_length: "消息最大長度",
                used_exclamation_mark_total: "感嘆號使用總數",
                used_formatting_code_count: "快速格式化代碼使用次數",
                used_question_mark_total: "問號使用總數",
                session: {
                    resent_max_count: "會話內消息重新發送最多次數",
                    sent_character_max_total: "會話內發送最多總字數",
                    sent_max_count: "會話內消息發送最多次數"
                }
            },
            overview: {
                last_session_created: "最近一次會話啟動時間",
                session_created_count: "會話啟動次數",
                session_created_daily_average: "每個活動日會話啟動平均次數",
                session_created_days: "會話活動總天數",
                session_created_statistic_daily_rate: "每日會話活動率",
                session_duration_average_second: "會話平均時長",
                session_duration_max_second: "會話最大時長",
                session_duration_total_second: "會話總時長"
            }
        },
        misc: {
            view_statistic_count: "“這是甚麼？統計資訊？看一下！”"
        }
    },
    statistic_info: {
        empty_timestamp: "從未發生",
        footer_description: "部分統計項需要在結束當前會話後才能完成統計。<br>這些數據僅存儲於瀏覽器中，更換瀏覽器或清除瀏覽器數據會失去統計數據。<br>統計開始於：{ created_at }<br>統計截止於：{ modified_at }"
    },
    studio: {
        title: {
            text_to_messages: "文本轉消息格式 · Echo Live 工作室"
        },
        text_to_messages: {
            colon: "：",
            label: {
                character_split: "說話人分隔符",
                text: "對話文本"
            },
            tabpage: {
                edit: {
                    title: "編輯",
                    description: "編輯文本 [alt+1]"
                },
                output: {
                    title: "輸出",
                    description: "輸出消息格式 [alt+2]"
                }
            }
        }
    },
    timing_function: {
        ease: "平滑",
        linear: "線性",
        ease_in: "緩出",
        ease_out: "緩入",
        ease_in_out: "緩入緩出",
        ease_in_sine: "正弦緩出",
        ease_out_sine: "正弦緩入",
        ease_in_out_sine: "正弦緩入緩出",
        ease_in_cubic: "三次方緩出",
        ease_out_cubic: "三次方緩入",
        ease_in_out_cubic: "三次方緩入緩出",
        ease_in_circ: "圓形緩出",
        ease_out_circ: "圓形緩入",
        ease_in_out_circ: "圓形緩入緩出",
        ease_in_back: "回退緩出",
        ease_out_back: "回退緩入",
        ease_in_out_back: "回退緩入緩出"
    },
    typing: {
        example_name: "追音",
        example_name_2: "Sheep-realms",
        no_name: "匿名",
        label: {
            generating: {
                no_username: "正在生成回覆",
                user_1: "{user} 正在生成回覆",
                user_2: "{user} 和 {user2} 正在生成回覆",
                user_multi: "{user}、{user2} 等 {n} 位智能體正在生成回覆"
            },
            rolling_keyboard: {
                no_username: "正在滾鍵盤",
                user_1: "{user} 正在滾鍵盤",
                user_2: "{user} 和 {user2} 正在滾鍵盤",
                user_multi: "{user}、{user2} 等 {n} 只貓咪正在滾鍵盤"
            },
            searching: {
                no_username: "正在聯網搜索",
                user_1: "{user} 正在聯網搜索",
                user_2: "{user} 和 {user2} 正在聯網搜索",
                user_multi: "{user}、{user2} 等 {n} 位智能體正在聯網搜索"
            },
            thinking: {
                no_username: "正在思考",
                user_1: "{user} 正在思考",
                user_2: "{user} 和 {user2} 正在思考",
                user_multi: "{user}、{user2} 等 {n} 人正在思考"
            },
            transmission: {
                no_username: "正在傳輸信息",
                user_1: "{user} 正在傳輸信息",
                user_2: "{user} 和 {user2} 正在傳輸信息",
                user_multi: "{user}、{user2} 等 {n} 人正在傳輸信息"
            },
            typing: {
                no_username: "正在輸入",
                user_1: "{user} 正在輸入",
                user_2: "{user} 和 {user2} 正在輸入",
                user_multi: "{user}、{user2} 等 {n} 人正在輸入"
            }
        }
    },
    updater: {
        download_assets: "下載文件",
        notice_title: "發現更新：{version}",
        notice_title_experimental: "發現實驗性更新：{version}",
        notice_title_important: "發現重要更新：{version}",
        notice_title_incremental: "發現增量更新：{version}",
        notice_title_optimization: "發現優化更新：{version}",
        notice_title_patch: "發現補丁更新：{version}",
        notice_title_security: "發現安全更新：{version}",
        notice_title_technical: "發現技術性更新：{version}",
        notice_content_editor: "您可以打開配置文件編輯器獲取詳細資訊或自行前往 GitHub 下載最新版本。",
        notice_content_settings: "您可以更新到新版本，點此了解詳細資訊。",
        releases_author: "作者：{value}",
        releases_created_at: "發佈時間：{value}",
        releases_details: "發行版本詳情",
        releases_details_tips: "如出現內容渲染錯誤，請前往 GitHub 查看原文。"
    },
    window: {
        config_font_size_overload: {
            title: "您是認真的嗎？",
            message: "您確定要使用以下配置嗎？",
            font_size_review: "字體大小：{value}"
        },
        clear_local_storage: {
            title: "清除本地存儲數據",
            message: "您確定要清除本地存儲數據嗎？<br>這是一個不可逆的操作，您將會永久丟失這些數據。"
        }
    }
};

echoLiveSystem.registry.setLanguageRegistryValue(lang_zho_Hant_HK);