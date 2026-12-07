const config = {
    "data_version": 19,
    "global": {
        "language": "zho-Hans",
        "theme": "vanilla",
        "theme_variant": "",
        "theme_script_enable": false,
        "color_scheme": "auto",
        "touchscreen_layout": false,
        "controller_layout_reverse": false,
        "thin_scrollbar": false,
        "live_font_weight": "inherit"
    },
    "echo": {
        "print_speed": 30,
        "html_format_enable": true
    },
    "echolive": {
        "style": {
            "live_theme": "",
            "live_theme_variant": "",
            "live_theme_script_enable": false
        },
        "layout": {
            "username_text_align_right": false,
            "diplay_controller": true,
            "controller": "neo_icon"
        },
        "broadcast": {
            "enable": true,
            "channel": "sheep-realms:echolive",
            "websocket_enable": false,
            "websocket_url": "ws://127.0.0.1:3000",
            "websocket_reconnect_limit": 5,
            "experimental_api_enable": false
        },
        "messages_polling": {
            "enable": true,
            "tick": 250
        },
        "sleep": {
            "enable": true,
            "during_printing_stop_print": true
        },
        "print_audio": {
            "enable": false,
            "name": "typewriter_loop",
            "volume": 0.5,
            "rate": 1,
            "subtrack_volume": 0.15,
            "subtrack_rate": 1
        },
        "next_audio": {
            "enable": false,
            "name": "enter",
            "volume": 0.5,
            "rate": 1
        },
        "print_effect": {
            "name": "none",
            "duration": 250,
            "scale": 1,
            "timing_function": "ease-out"
        },
        "display": {
            "auto": false,
            "hidden_wait_time": 20000,
            "long_text_compensation_rate": 0.15,
            "hidden_time": 1000,
            "show_time": 500
        },
        "typing": {
            "enable": false,
            "username_enable": false,
            "max_username_length": 16,
            "label": "typing"
        },
        "speech_synthesis": {
            "enable": false,
            "voice": "",
            "pitch": 1,
            "rate": 1,
            "delay": 0,
            "speech_emoji": false,
            "speech_subtrack": false,
            "ignored_characters": ""
        },
        "image": {
            "enable": true,
            "allow_data_url_and_relative_url": true,
            "default_max_size": 3
        },
        "filter": {
            "enable": true,
            "duplicate_chinese_mood_symbol_slice_enable": true
        },
        "next_effect_name": "none",
        "next_effect_duration": 0,
        "print_start_effect_name": "none",
        "print_start_effect_duration": 0,
        "print_end_effect_name": "none",
        "print_end_effect_duration": 0
    },
    "editor": {
        "function": {
            "tabpage_config_enable": false,
            "tabpage_output_enable": true,
            "client_state_panel_enable": false,
            "history_resend_bubble": false,
            "history_maximum": 128,
            "log_line_maximum": 512,
            "images_cache_maximum": 64
        },
        "websocket": {
            "enable": false,
            "url": "ws://127.0.0.1:3000",
            "auto_url": true,
            "reconnect_limit": 5,
            "disable_broadcast": false
        },
        "color_picker": {
            "palette": "all",
            "recently_auto_sort": true,
            "contrast_enable": false,
            "contrast_background_color": "#ffffff",
            "contrast_threshold": 3.8
        },
        "emoji_picker": {
            "emoji": "all"
        },
        "form": {
            "username": "",
            "quote_before": "「",
            "quote_after": "」",
            "ontput_before_enable": 0,
            "output_before": "echolive.send(",
            "ontput_after_enable": 0,
            "output_after": ");"
        }
    },
    "history": {
        "style": {
            "history_theme": "",
            "history_theme_variant": "",
            "history_theme_script_enable": false
        },
        "layout": {
            "message_list_reverse": false,
            "message_item_reverse": false,
            "display_username": true,
            "display_time": true
        },
        "message": {
            "remove_continuous_duplicate": true,
            "latest_message_hide": true,
            "live_display_hidden_latest_message_show": true
        },
        "text_style": {
            "enable": false,
            "allow_basic_style": true,
            "allow_color": false,
            "allow_background_color": false,
            "allow_font_size": false
        }
    },
    "character": {
        "avatar": {
            "name": "echo_otone",
            "action": "",
            "scene": ""
        },
        "avatar_switch_effect": {
            "name": "fade-in",
            "duration": 250,
            "scale": 1,
            "timing_function": "ease-out"
        }
    },
    "accessibility": {
        "font_size": 16,
        "use_short_language_iso_code": false,
        "unlock_page_width": false,
        "high_contrast": false,
        "high_contrast_outline_color": "#00E9FF",
        "high_contrast_outline_size": "2px",
        "high_contrast_outline_style": "solid",
        "protanopia_and_deuteranopia": false,
        "color_identification_rule": "none",
        "link_underline": false,
        "animation_disable": false,
        "power_saving_mode": false,
        "send_on_enter": false
    },
    "advanced": {
        "broadcast": {
            "allow_name_duplicate": false,
            "allow_send_duplicate_message": false,
            "websocket_heartbeat_backoff_scale": 1,
            "websocket_heartbeat_duration": 20000
        },
        "editor": {
            "forced_display_split_message": false,
            "history_minimum_breaker_threshold": 128
        },
        "settings": {
            "display_config_key": false,
            "display_hidden_option": false,
            "speech_synthesis_voices_maximum": 64
        },
        "performance": {
            "foreach_text_style_by_message_data": false,
            "row_search_threshold": 1
        },
        "device": {
            "enable": true
        },
        "obs_api": {
            "allow_scene_name_set_attribute": true,
            "echolive_mini_size_coefficient": 0.5926
        }
    },
    "selector": {}
}