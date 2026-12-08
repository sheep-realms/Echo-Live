echoLiveSystem.registry.loadRegistry('slot_settings_wrapper_after', 'name', [
    {
        name: 'echolive.layout.controller',
        value: (id, data) => {
            const _getContent = name => PortalPreview.controller(
                echoLiveSystem.registry.getRegistryValue('live_controller', name)
            );
            data.onInputChange(value => {
                const controller = echoLiveSystem.registry.getRegistryValue('live_controller', value);
                if (controller === undefined) return;
                $('#settings-preview-wrapper-live-controller').html(_getContent(value));
            })

            return `<div id="settings-preview-wrapper-live-controller" class="settings-preview-wrapper" aria-hidden="true">
                ${ _getContent(data.value) }
            </div>`
        }
    }, {
        name: 'echolive.typing.label',
        value: (id, data) => {
            let usernameEnable = data.valueGet('echolive.typing.username_enable');
            const _getContent = labelData => `${ Icon.getIcon(labelData.icon) }<span class="preview-typing-content">${ $t(
                usernameEnable ? `typing.label.${labelData.name}.user_multi` : `typing.label.${labelData.name}.no_username`,
                {
                    user: $t('typing.example_name'),
                    user2: $t('typing.example_name_2'),
                    n: 5
                }
            ) }</span>`;
            const dl = echoLiveSystem.registry.getRegistryValue('typing_label', data.value);

            data.onInputChange(value => {
                const label = echoLiveSystem.registry.getRegistryValue('typing_label', value);
                usernameEnable = data.valueGet('echolive.typing.username_enable');
                if (label === undefined) return;
                $('#settings-preview-wrapper-typing-label').html(_getContent(label));
            })

            return `<div id="settings-preview-wrapper-typing-label" class="settings-preview-wrapper" aria-hidden="true">
                ${ dl ? _getContent(dl) : '' }
            </div>`
        }
    }, {
        name: 'accessibility.font_size',
        value: (id, data) => {
            return `<div class="review-font-size-card" aria-hidden="true" style="--font-size-base-review: ${data.config.accessibility.font_size}px; font-size: var(--font-size-base);">
                <div class="example-1">${ $t('config.accessibility.font_size.example_1') }</div>
                <div class="example-2">${ $t('config.accessibility.font_size.example_2') }</div>
            </div>`;
        }
    }, {
        name: 'accessibility.protanopia_and_deuteranopia',
        value: () => {
            return `<div class="review-color-card" aria-label="${ $t('settings.label.accessibility_color_card') }">
                <div class="general"><div class="fg">${ $t('settings.functional_color.general') }</div><div class="bg"></div></div>
                <div class="safe"><div class="fg">${ $t('settings.functional_color.safe') }</div><div class="bg"></div></div>
                <div class="warn"><div class="fg">${ $t('settings.functional_color.warn') }</div><div class="bg"></div></div>
                <div class="danger"><div class="fg">${ $t('settings.functional_color.danger') }</div><div class="bg"></div></div>
            </div>`;
        }
    }, {
        name: 'accessibility.color_identification_rule',
        value: (id, data) => {
            const _item = (id) => {
                return `<div class="item">
                    <div class="icon-container" id="color-identification-${id}">
                        <div class="icon" aria-hidden="true"></div>
                    </div>
                    <div class="title">${ $t('settings.color_identification.' + id) }</div>
                </div>`
            };

            const colors = [
                'red', 'yellow', 'blue', 'black', 'white',
                'orange', 'green', 'brown', 'violet', 'pink', 'gray'
            ]

            const _getColorData = value => {
                return {
                    color: value,
                    brightness: 'middle',
                    alpha: 100
                }
            }

            const _clear = () => {
                $('.review-color-identification .icon-container .icon').text('');
            };

            const _render = value => {
                _clear();
                if (value === '' || value === 'none') return;
                const regValue = echoLiveSystem.registry.getRegistryValue('color_identification_rule', value);
                
                if (regValue === undefined && !Array.isArray(regValue.rules)) return;

                setTimeout(() => {
                    colors.forEach(e => {
                        const $sel = $(`#color-identification-${e} .icon`);
                        const payload = EchoLiveTools.findColorIdentificationRule(regValue.rules, _getColorData(e));
                        if (payload === undefined) return;
                        $sel.html(Icon.getIcon(payload.icon));
                    });
                })
            }

            data.onReady(_render);
            data.onInputChange(_render);

            return `<div class="review-color-identification" aria-label="${ $t('settings.label.accessibility_color_identification') }">
                <div class="row">
                    ${ _item('red') }
                    ${ _item('yellow') }
                    ${ _item('blue') }
                    ${ _item('black') }
                    ${ _item('white') }
                </div>
                <div class="row">
                    ${ _item('orange') }
                    ${ _item('green') }
                    ${ _item('brown') }
                    ${ _item('violet') }
                    ${ _item('pink') }
                    ${ _item('gray') }
                </div>
            </div>`;
        }
    }
]);