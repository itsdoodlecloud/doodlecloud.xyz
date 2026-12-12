container.innerHTML = html;
        bindPropertyListeners(scr, selEl);
      }

      function bindPropertyListeners(scr, selEl) {
        const appInp = $('propAppName');
        if (appInp) {
          appInp.addEventListener('input', (e) => {
            state.appName = e.target.value;
            markDirty(true);
            renderSwiftCode();
          });
        }

        const scrNameInp = $('propScreenName');
        if (scrNameInp && scr) {
          scrNameInp.addEventListener('change', (e) => {
            const safe = sanitizeSwiftIdentifier(e.target.value, scr.id);
            const oldId = scr.id;
            scr.id = safe;
            scr.name = safe;
            if (state.activeScreenId === oldId) state.activeScreenId = safe;
            if (state.runtime.currentScreenId === oldId) state.runtime.currentScreenId = safe;
            state.screens.forEach(s => {
              s.elements.forEach(item => {
                if (item.props.targetScreen === oldId) item.props.targetScreen = safe;
              });
            });
            markDirty(true);
            renderAll();
          });
        }

        const tabTitleInp = $('propTabTitle');
        if (tabTitleInp && scr) {
          tabTitleInp.addEventListener('input', (e) => {
            scr.tabTitle = e.target.value;
            markDirty(true);
            renderScreenControls();
            renderCanvas();
            renderSwiftCode();
          });
        }

        const tabSymInp = $('propTabSymbol');
        if (tabSymInp && scr) {
          tabSymInp.addEventListener('input', (e) => {
            scr.tabSymbol = e.target.value.trim() || 'house.fill';
            markDirty(true);
            renderSwiftCode();
          });
        }

        const pCol = $('propAccentColor');
        const pHex = $('propAccentHex');
        if (pCol) pCol.addEventListener('input', (e) => setAccentColor(e.target.value));
        if (pHex) pHex.addEventListener('change', (e) => setAccentColor(e.target.value));

        const pMenuBtn = $('propToggleMenuBar');
        if (pMenuBtn) {
          pMenuBtn.addEventListener('click', () => {
            state.menuBarEnabled = !state.menuBarEnabled;
            markDirty(true);
            renderAll();
          });
        }

        if (!selEl) return;

        const elText = $('propElText');
        if (elText) {
          elText.addEventListener('input', (e) => {
            selEl.props.text = e.target.value;
            markDirty(true);
            renderCanvas();
            renderSwiftCode();
          });
        }

        const elSym = $('propElSymbol');
        if (elSym) {
          elSym.addEventListener('input', (e) => {
            selEl.props.symbol = e.target.value;
            markDirty(true);
            renderCanvas();
            renderSwiftCode();
          });
        }

        const elAct = $('propElAction');
        if (elAct) {
          elAct.addEventListener('change', (e) => {
            selEl.props.action = e.target.value;
            markDirty(true);
            renderProperties();
            renderSwiftCode();
          });
        }

        const elTarget = $('propElTargetScreen');
        if (elTarget) {
          elTarget.addEventListener('change', (e) => {
            selEl.props.targetScreen = e.target.value;
            markDirty(true);
            renderSwiftCode();
          });
        }

        const elAlert = $('propElAlertMsg');
        if (elAlert) {
          elAlert.addEventListener('input', (e) => {
            selEl.props.alertMessage = e.target.value;
            markDirty(true);
            renderSwiftCode();
          });
        }

        const fillCol = $('propFillColor');
        const fillTxt = $('propFillText');
        if (fillCol) {
          fillCol.addEventListener('input', (e) => {
            selEl.props.fillColor = e.target.value.toUpperCase();
            if (fillTxt) fillTxt.value = selEl.props.fillColor;
            markDirty(true);
            renderCanvas();
            renderSwiftCode();
          });
        }
        if (fillTxt) {
          fillTxt.addEventListener('change', (e) => {
            selEl.props.fillColor = e.target.value.trim();
            markDirty(true);
            renderCanvas();
            renderSwiftCode();
          });
        }

        const txtCol = $('propTextColor');
        const txtStr = $('propTextStr');
        if (txtCol) {
          txtCol.addEventListener('input', (e) => {
            selEl.props.textColor = e.target.value.toUpperCase();
            if (txtStr) txtStr.value = selEl.props.textColor;
            markDirty(true);
            renderCanvas();
            renderSwiftCode();
          });
        }
        if (txtStr) {
          txtStr.addEventListener('change', (e) => {
            selEl.props.textColor = e.target.value.trim();
            markDirty(true);
            renderCanvas();
            renderSwiftCode();
          });
        }

        const fontInp = $('propFontSize');
        if (fontInp) {
          fontInp.addEventListener('input', (e) => {
            selEl.props.fontSize = Math.max(8, Math.min(72, Number(e.target.value) || 14));
            markDirty(true);
            renderCanvas();
            renderSwiftCode();
          });
        }

        const radInp = $('propCornerRadius');
        if (radInp) {
          radInp.addEventListener('input', (e) => {
            selEl.props.cornerRadius = Math.max(0, Math.min(150, Number(e.target.value) || 0));
            markDirty(true);
            renderCanvas();
            renderSwiftCode();
          });
        }

        const gx = $('propGeomX');
        const gy = $('propGeomY');
        const gw = $('propGeomW');
        const gh = $('propGeomH');
        if (gx) gx.addEventListener('input', (e) => { selEl.x = Number(e.target.value) || 0; markDirty(true); renderCanvas(); renderSwiftCode(); });
        if (gy) gy.addEventListener('input', (e) => { selEl.y = Number(e.target.value) || 0; markDirty(true); renderCanvas(); renderSwiftCode(); });
        if (gw) gw.addEventListener('input', (e) => { selEl.w = Math.max(16, Number(e.target.value) || 24); markDirty(true); renderCanvas(); renderSwiftCode(); });
        if (gh) gh.addEventListener('input', (e) => { selEl.h = Math.max(12, Number(e.target.value) || 16); markDirty(true); renderCanvas(); renderSwiftCode(); });

        const dupBtn = $('btnPropDuplicate');
        const delBtn = $('btnPropDelete');
        if (dupBtn) dupBtn.addEventListener('click', duplicateSelectedElement);
        if (delBtn) delBtn.addEventListener('click', deleteSelectedElement);
      }

      // SwiftUI Code Generator (ContentView.swift)
      function swiftColorExpr(val, fallback) {
        if (val === 'accent') return 'Color.accentColor';
        if (val === 'transparent') return 'Color.clear';
        const hex = normalizeHex(val, fallback);
        return `Color(hex: "${hex}")`;
      }

      function generateSwiftCode() {
        const structName = sanitizeSwiftIdentifier(state.appName, 'FlightforgeApp');
        const stateLines = [];
        let hasAlert = false;
        let hasCounter = false;

        if (state.menuBarEnabled) {
          stateLines.push(`@State private var selectedTab: String = "${escapeSwift(state.screens[0].id)}"`);
        } else if (state.screens.length > 1) {
          stateLines.push(`@State private var activeScreen: String = "${escapeSwift(state.screens[0].id)}"`);
        }

        state.screens.forEach(scr => {
          scr.elements.forEach(el => {
            const p = el.props;
            if (el.type === 'textfield') {
              stateLines.push(`@State private var ${el.id}Text: String = ""`);
            } else if (el.type === 'toggle') {
              stateLines.push(`@State private var ${el.id}On: Bool = ${p.checked ? 'true' : 'false'}`);
            } else if (el.type === 'slider') {
              stateLines.push(`@State private var ${el.id}Value: Double = ${Number(p.value ?? 50)}`);
            } else if (el.type === 'segmented') {
              stateLines.push(`@State private var ${el.id}Index: Int = ${Number(p.selectedIndex || 0)}`);
            }
            if (p.action === 'alert') hasAlert = true;
            if (p.action === 'none' && el.type === 'button') hasCounter = true;
          });
        });

        if (hasCounter) {
          stateLines.push(`@State private var tapCount: Int = 0`);
        }
        if (hasAlert) {
          stateLines.push(`@State private var showAlert: Bool = false`);
          stateLines.push(`@State private var alertMessage: String = ""`);
        }

        const renderElSwift = (el, indent) => {
          const p = el.props;
          const cx = Math.round(el.x + el.w / 2);
          const cy = Math.round(el.y + el.h / 2);
          const fillExpr = swiftColorExpr(p.fillColor, '#0A7AFF');
          const fgExpr = swiftColorExpr(p.textColor, '#FFFFFF');
          const rad = Number(p.cornerRadius || 0);
          const fs = Number(p.fontSize || 14);
          const txt = escapeSwift(String(p.text || '').replace(/\{count\}/g, '\\(tapCount)'));
          const sym = escapeSwift(p.symbol || 'star.fill');

          const buildAction = () => {
            if (p.action === 'navigate') {
              const target = escapeSwift(p.targetScreen || state.screens[0].id);
              return state.menuBarEnabled ? `selectedTab = "${target}"` : `activeScreen = "${target}"`;
            }
            if (p.action === 'alert') {
              const msg = escapeSwift(p.alertMessage || 'Alert triggered!');
              return `alertMessage = "${msg}"; showAlert = true`;
            }
            return `tapCount += 1`;
          };

          const lines = [];
          switch (el.type) {
            case 'button':
              lines.push(`${indent}Button("${txt || 'Button'}") {`);
              lines.push(`${indent}    ${buildAction()}`);
              lines.push(`${indent}}`);
              lines.push(`${indent}.font(.system(size: ${fs}, weight: .semibold))`);
              lines.push(`${indent}.foregroundStyle(${fgExpr})`);
              lines.push(`${indent}.frame(width: ${el.w}, height: ${el.h})`);
              lines.push(`${indent}.background(${fillExpr})`);
              lines.push(`${indent}.clipShape(RoundedRectangle(cornerRadius: ${rad}))`);
              break;

            case 'label':
              lines.push(`${indent}Text("${txt || 'Label'}")`);
              lines.push(`${indent}    .font(.system(size: ${fs}, weight: .semibold))`);
              lines.push(`${indent}    .foregroundStyle(${fgExpr})`);
              lines.push(`${indent}    .frame(width: ${el.w}, height: ${el.h}, alignment: .leading)`);
              break;

            case 'textfield':
              lines.push(`${indent}TextField("${txt || 'Enter text...'}", text: $${el.id}Text)`);
              lines.push(`${indent}    .font(.system(size: ${fs}))`);
              lines.push(`${indent}    .foregroundStyle(${fgExpr})`);
              lines.push(`${indent}    .padding(.horizontal, 10)`);
              lines.push(`${indent}    .frame(width: ${el.w}, height: ${el.h})`);
              lines.push(`${indent}    .background(${fillExpr})`);
              lines.push(`${indent}    .clipShape(RoundedRectangle(cornerRadius: ${rad}))`);
              break;

            case 'toggle':
              lines.push(`${indent}Toggle("${txt || 'Toggle'}", isOn: $${el.id}On)`);
              lines.push(`${indent}    .font(.system(size: ${fs}))`);
              lines.push(`${indent}    .tint(Color.accentColor)`);
              lines.push(`${indent}    .padding(.horizontal, 10)`);
              lines.push(`${indent}    .frame(width: ${el.w}, height: ${el.h})`);
              lines.push(`${indent}    .background(${fillExpr})`);
              lines.push(`${indent}    .clipShape(RoundedRectangle(cornerRadius: ${rad}))`);
              break;

            case 'slider':
              lines.push(`${indent}Slider(value: $${el.id}Value, in: 0...100)`);
              lines.push(`${indent}    .tint(Color.accentColor)`);
              lines.push(`${indent}    .frame(width: ${el.w}, height: ${el.h})`);
              break;

            case 'segmented': {
              const opts = String(p.text || 'One, Two, Three').split(',').map(s => s.trim()).filter(Boolean);
              lines.push(`${indent}Picker("${el.id}", selection: $${el.id}Index) {`);
              (opts.length ? opts : ['One', 'Two']).forEach((o, i) => {
                lines.push(`${indent}    Text("${escapeSwift(o)}").tag(${i})`);
              });
              lines.push(`${indent}}`);
              lines.push(`${indent}.pickerStyle(.segmented)`);
              lines.push(`${indent}.frame(width: ${el.w}, height: ${el.h})`);
              break;
            }

            case 'icon':
              lines.push(`${indent}Image(systemName: "${sym}")`);
              lines.push(`${indent}    .font(.system(size: ${fs}))`);
              lines.push(`${indent}    .foregroundStyle(${fgExpr})`);
              lines.push(`${indent}    .frame(width: ${el.w}, height: ${el.h})`);
              break;

            case 'card':
              lines.push(`${indent}RoundedRectangle(cornerRadius: ${rad})`);
              lines.push(`${indent}    .fill(${fillExpr})`);
              lines.push(`${indent}    .frame(width: ${el.w}, height: ${el.h})`);
              break;

            case 'progress':
              lines.push(`${indent}ProgressView(value: ${Number(p.progress ?? 0.65)})`);
              lines.push(`${indent}    .tint(Color.accentColor)`);
              lines.push(`${indent}    .frame(width: ${el.w}, height: ${el.h})`);
              break;

            case 'navbar':
              lines.push(`${indent}HStack {`);
              lines.push(`${indent}    Text("${txt || 'Title'}")`);
              lines.push(`${indent}        .font(.system(size: ${fs}, weight: .bold))`);
              lines.push(`${indent}        .foregroundStyle(${fgExpr})`);
              lines.push(`${indent}    Spacer()`);
              lines.push(`${indent}    Button(action: { ${buildAction()} }) {`);
              lines.push(`${indent}        Image(systemName: "${sym}")`);
              lines.push(`${indent}    }`);
              lines.push(`${indent}}`);
              lines.push(`${indent}.padding(.horizontal, 14)`);
              lines.push(`${indent}.frame(width: ${el.w}, height: ${el.h})`);
              lines.push(`${indent}.background(${fillExpr})`);
              break;

            default:
              lines.push(`${indent}Text("${txt || el.type}").frame(width: ${el.w}, height: ${el.h})`);
              break;
          }

          lines.push(`${indent}.position(x: ${cx}, y: ${cy})`);
          return lines.join('\n');
        };

        const renderScreenBlock = (scr, indent) => {
          const bgSystem = state.darkMode ? 'Color.black' : 'Color(.systemBackground)';
          let out = `${indent}ZStack {\n`;
          out += `${indent}    ${bgSystem}.ignoresSafeArea()\n`;
          if (scr.elements.length > 0) {
            out += scr.elements.map(el => renderElSwift(el, indent + '    ')).join('\n\n') + '\n';
          }
          out += `${indent}}`;
          return out;
        };

        let bodyContent = '';
        if (state.menuBarEnabled) {
          const tabs = state.screens.slice(0, MAX_SCREENS).map(scr => {
            const tabLabel = escapeSwift(scr.tabTitle || scr.name);
            const tabSym = escapeSwift(scr.tabSymbol || 'house.fill');
            return `${renderScreenBlock(scr, '            ')}\n            .tabItem {\n                Label("${tabLabel}", systemImage: "${tabSym}")\n            }\n            .tag("${escapeSwift(scr.id)}")`;
          }).join('\n');
          bodyContent = `        TabView(selection: $selectedTab) {\n${tabs}\n        }`;
        } else if (state.screens.length === 1) {
          bodyContent = renderScreenBlock(state.screens[0], '        ');
        } else {
          const branches = state.screens.map((scr, i) => {
            const kw = i === 0 ? 'if' : 'else if';
            return `            ${kw} activeScreen == "${escapeSwift(scr.id)}" {\n${renderScreenBlock(scr, '                ')}\n            }`;
          }).join('\n');
          bodyContent = `        Group {\n${branches}\n        }`;
        }

        const alertMod = hasAlert
          ? `\n        .alert("Flightforge", isPresented: $showAlert) {\n            Button("OK", role: .cancel) { }\n        } message: {\n            Text(alertMessage)\n        }`
          : '';

        const schemeMod = state.darkMode ? '\n        .preferredColorScheme(.dark)' : '\n        .preferredColorScheme(.light)';

        return `import SwiftUI

struct ContentView: View {
${stateLines.map(l => '    ' + l).join('\n')}

    var body: some View {
${bodyContent}
        .tint(Color(hex: "${state.accentColor}"))
        .frame(width: ${CANVAS_W}, height: ${CANVAS_H})${alertMod}${schemeMod}
    }
}

struct ${structName}App: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
        }
    }
}

extension Color {
    init(hex: String) {
        let cleaned = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: cleaned).scanHexInt64(&int)
        let r = Double((int >> 16) & 0xFF) / 255.0
        let g = Double((int >> 8) & 0xFF) / 255.0
        let b = Double(int & 0xFF) / 255.0
        self.init(red: r, green: g, blue: b)
    }
}

#Preview {
    ContentView()
}
`;
      }

      function renderSwiftCode() {
        const pre = $('swiftCodePre');
        if (pre) pre.textContent = generateSwiftCode();
      }

      // .ffpr File Save / Open / New
      function exportFfprProject() {
        const safeName = sanitizeSwiftIdentifier(state.appName, 'FlightforgeApp');
        const payload = {
          format: 'flightforge.ffpr',
          version: 1,
          appName: state.appName,
          accentColor: state.accentColor,
          darkMode: state.darkMode,
          menuBarEnabled: state.menuBarEnabled,
          activeScreenId: state.activeScreenId,
          screens: state.screens
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${safeName}.ffpr`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        markDirty(false);
        showToast(`Saved ${safeName}.ffpr`);
      }

      function applyLoadedFfprData(raw, fallbackTitle) {
        if (!raw || typeof raw !== 'object' || !Array.isArray(raw.screens) || raw.screens.length === 0) {
          showToast('Invalid .ffpr project file');
          return;
        }

        const next = createDefaultState();
        next.appName = typeof raw.appName === 'string' && raw.appName.trim() ? raw.appName.trim() : (fallbackTitle || 'FlightforgeApp');
        next.accentColor = normalizeHex(raw.accentColor, '#0A7AFF');
        next.darkMode = Boolean(raw.darkMode);
        next.menuBarEnabled = Boolean(raw.menuBarEnabled);

        next.screens = raw.screens.slice(0, MAX_SCREENS).map((s, idx) => {
          const id = sanitizeSwiftIdentifier(s.id || s.name || `screen${idx + 1}`, `screen${idx + 1}`);
          const preset = TAB_DEFAULTS[idx % TAB_DEFAULTS.length];
          const elems = Array.isArray(s.elements) ? s.elements.map((el, eIdx) => {
            const spec = TOOLBOX_CATALOG.find(c => c.type === el.type) || TOOLBOX_CATALOG[0];
            return {
              id: sanitizeSwiftIdentifier(el.id, `${spec.type}${eIdx + 1}`),
              type: spec.type,
              x: Number(el.x) || 40,
              y: Number(el.y) || 120,
              w: Math.max(16, Number(el.w) || spec.w),
              h: Math.max(12, Number(el.h) || spec.h),
              props: Object.assign({}, spec.props, el.props || {})
            };
          }) : [];
          return {
            id,
            name: id,
            tabTitle: typeof s.tabTitle === 'string' ? s.tabTitle : preset.title,
            tabSymbol: typeof s.tabSymbol === 'string' ? s.tabSymbol : preset.symbol,
            elements: elems
          };
        });

        const activeExists = next.screens.some(s => s.id === raw.activeScreenId);
        next.activeScreenId = activeExists ? raw.activeScreenId : next.screens[0].id;
        next.runtime.currentScreenId = next.activeScreenId;
        next.isDirty = false;

        state = next;
        setAccentColor(state.accentColor);
        markDirty(false);
        renderAll();
        fitPhoneToStage();
        showToast(`Opened ${state.appName}.ffpr`);
      }

      function performNewProject() {
        state = createDefaultState();
        setAccentColor('#0A7AFF');
        markDirty(false);
        renderAll();
        fitPhoneToStage();
        showToast('Started new Flightforge project');
      }

      // Copy & Download Swift
      function copySwiftToClipboard() {
        const code = generateSwiftCode();
        const btn = $('btnCopySwift');

        const onCopied = () => {
          showToast('Copied ContentView.swift');
          if (btn) {
            const prev = btn.textContent;
            btn.textContent = 'Copied!';
            setTimeout(() => {
              btn.textContent = prev || 'Copy Swift';
            }, 1500);
          }
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(code).then(onCopied).catch(() => fallbackCopy(code, onCopied));
        } else {
          fallbackCopy(code, onCopied);
        }
      }

      function fallbackCopy(text, done) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
        } catch (_) {}
        document.body.removeChild(ta);
        if (typeof done === 'function') done();
      }

      function downloadSwiftFile() {
        const code = generateSwiftCode();
        const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ContentView.swift';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('Downloaded ContentView.swift');
      }

      // Responsive phone scaling
      function fitPhoneToStage() {
        const stage = $('canvasStage');
        const scaler = $('phoneScaler');
        if (!stage || !scaler) return;
        const availW = Math.max(180, stage.clientWidth - 24);
        const availH = Math.max(240, stage.clientHeight - 24);
        const scale = Math.min(1, availW / 408, availH / 862);
        scaler.style.transform = `scale(${Math.max(0.35, scale)})`;
      }

      // Right tab switching
      function setRightTab(tab) {
        state.rightTab = tab;
        const tProp = $('tabBtnProperties');
        const tCode = $('tabBtnCode');
        const pProp = $('propertiesView');
        const pCode = $('codeView');

        if (tProp) tProp.classList.toggle('active', tab === 'properties');
        if (tCode) tCode.classList.toggle('active', tab === 'code');
        if (pProp) pProp.style.display = tab === 'properties' ? 'flex' : 'none';
        if (pCode) pCode.classList.toggle('active', tab === 'code');

        if (tab === 'code') renderSwiftCode();
      }

      // Mode switching
      function setMode(nextMode) {
        state.mode = nextMode;
        if (nextMode === 'run') {
          state.runtime.currentScreenId = state.activeScreenId;
          state.runtime.tapCount = 0;
          state.selectedElementId = null;
        } else {
          closeRunAlert();
        }
        renderAll();
      }

      function renderAll() {
        renderScreenControls();
        renderCanvas();
        renderProperties();
        renderSwiftCode();
      }

      function bindStaticEvents() {
        $('btnNewProject')?.addEventListener('click', () => {
          if (state.isDirty) {
            openConfirmModal('New Project', 'Discard unsaved changes and start a fresh Flightforge project?', performNewProject);
          } else {
            performNewProject();
          }
        });

        $('btnSaveFfpr')?.addEventListener('click', exportFfprProject);

        const fileInput = $('ffprFileInput');
        $('btnOpenFfpr')?.addEventListener('click', () => {
          const openPicker = () => {
            if (fileInput) {
              fileInput.value = '';
              fileInput.click();
            }
          };
          if (state.isDirty) {
            openConfirmModal('Open .ffpr File', 'Replace current unsaved changes with a .ffpr project file?', openPicker);
          } else {
            openPicker();
          }
        });

        fileInput?.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            try {
              const parsed = JSON.parse(String(ev.target.result || ''));
              const baseName = file.name.replace(/\.(ffpr|json)$/i, '');
              applyLoadedFfprData(parsed, baseName);
            } catch (_) {
              showToast('Could not parse .ffpr file');
            }
          };
          reader.readAsText(file);
        });

        $('screenSelect')?.addEventListener('change', (e) => switchActiveScreen(e.target.value));
        $('btnAddScreen')?.addEventListener('click', addScreen);
        $('btnDeleteScreen')?.addEventListener('click', deleteActiveScreen);

        $('btnToggleMenuBar')?.addEventListener('click', () => {
          state.menuBarEnabled = !state.menuBarEnabled;
          markDirty(true);
          renderAll();
        });

        $('btnToggleTheme')?.addEventListener('click', () => {
          state.darkMode = !state.darkMode;
          markDirty(true);
          renderAll();
        });

        const accentBtn = $('btnAccentToggle');
        const accentPop = $('accentPopover');
        accentBtn?.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!accentPop) return;
          const isOpen = accentPop.classList.toggle('open');
          accentBtn.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (e) => {
          const wrap = $('accentWrap');
          if (accentPop && wrap && !wrap.contains(e.target)) {
            accentPop.classList.remove('open');
            accentBtn?.setAttribute('aria-expanded', 'false');
          }
        });

        $('headerAccentColor')?.addEventListener('input', (e) => setAccentColor(e.target.value));
        $('headerAccentHex')?.addEventListener('change', (e) => setAccentColor(e.target.value));

        $('btnModeDesign')?.addEventListener('click', () => setMode('design'));
        $('btnModeRun')?.addEventListener('click', () => setMode('run'));

        $('btnDeleteSelected')?.addEventListener('click', deleteSelectedElement);

        const phoneFrame = $('phoneFrame');
        phoneFrame?.addEventListener('dragover', (e) => {
          if (state.mode === 'run') return;
          e.preventDefault();
          if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
          phoneFrame.classList.add('drag-over');
        });

        phoneFrame?.addEventListener('dragleave', (e) => {
          if (!phoneFrame.contains(e.relatedTarget)) {
            phoneFrame.classList.remove('drag-over');
          }
        });

        phoneFrame?.addEventListener('drop', (e) => {
          e.preventDefault();
          phoneFrame.classList.remove('drag-over');
          if (state.mode === 'run') return;
          const droppedType = draggedToolboxType || (e.dataTransfer && e.dataTransfer.getData('text/plain'));
          draggedToolboxType = null;
          if (!droppedType) return;

          const rect = phoneFrame.getBoundingClientRect();
          const scale = getCanvasScale();
          const x = (e.clientX - rect.left) / scale;
          const y = (e.clientY - rect.top) / scale;
          addElementToScreen(droppedType, x, y);
        });

        phoneFrame?.addEventListener('pointerdown', (e) => {
          if (state.mode !== 'design') return;
          if (e.target === phoneFrame || e.target === $('elementsLayer') || e.target === $('emptyScreenHint')) {
            state.selectedElementId = null;
            renderCanvas();
            renderProperties();
          }
        });

        $('btnDismissRunAlert')?.addEventListener('click', closeRunAlert);
        $('runAlertOverlay')?.addEventListener('click', (e) => {
          if (e.target === $('runAlertOverlay')) closeRunAlert();
        });

        $('tabBtnProperties')?.addEventListener('click', () => setRightTab('properties'));
        $('tabBtnCode')?.addEventListener('click', () => setRightTab('code'));

        $('btnCopySwift')?.addEventListener('click', copySwiftToClipboard);
        $('btnDownloadSwift')?.addEventListener('click', downloadSwiftFile);

        $('btnModalCancel')?.addEventListener('click', closeConfirmModal);
        $('confirmModal')?.addEventListener('click', (e) => {
          if (e.target === $('confirmModal')) closeConfirmModal();
        });
        $('btnModalConfirm')?.addEventListener('click', () => {
          const fn = pendingModalAction;
          closeConfirmModal();
          if (typeof fn === 'function') fn();
        });

        window.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            closeConfirmModal();
            closeRunAlert();
            accentPop?.classList.remove('open');
          }
          if (state.mode === 'design' && (e.key === 'Delete' || e.key === 'Backspace')) {
            const tag = document.activeElement && document.activeElement.tagName;
            if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && state.selectedElementId) {
              e.preventDefault();
              deleteSelectedElement();
            }
          }
        });

        window.addEventListener('resize', fitPhoneToStage);
      }

      window.addEventListener('DOMContentLoaded', () => {
        bindStaticEvents();
        renderToolbox();
        renderAccentSwatches();
        markDirty(false);
        renderAll();
        fitPhoneToStage();
      });
    })();
