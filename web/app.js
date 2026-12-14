'use strict';
const $ = id => document.getElementById(id);
let lang = localStorage.getItem('awg3-language') === 'en' ? 'en' : 'ru';
let csrf = '', state = null, busy = false;
const en = {local:'Local control panel',logout:'Sign out',welcome:'Your VPN. Your router.',loginHint:'Use the panel password created during setup.',password:'Panel password',signin:'Sign in',routerRuns:'The panel and VPN run on the router. This browser is only a controller.',workspace:'CONNECTION WORKSPACE',subtitle:'Profiles, status and controls on your router.',refresh:'Refresh',overview:'Overview',profiles:'Profiles',diagnostics:'Diagnostics',settings:'Settings',control:'VPN CONTROLS',connection:'Service controls',controlHint:'Start and stop affect all service profiles.',start:'Start VPN',stop:'Stop',routesHint:'Manage routes and policies in the Netcraze interface.',startup:'AFTER REBOOT',autostart:'VPN autostart',enable:'Enable',disableStop:'Disable and stop VPN',tunnels:'Tunnels',handshakeHint:'Engine availability and a handshake are different signals. A recent handshake does not replace traffic and PingCheck verification.',import:'Import profile',importHint:'Choose .vpn, .txt or .conf, or paste a key. Use a separate profile per device.',target:'Profile name',targetHint:'To replace, use the existing name without .conf. New profiles can be added while the service is stopped.',file:'Profile file',orKey:'Or a vpn:// key',ipv4:'IPv4 only. Firmware DNS is retained. Verify connectivity to the new server afterwards.',apply:'Validate and apply',backups:'Backups',backupHint:'A backup is saved before replacement. Restore applies it to the original profile.',pingHint:'Firmware connectivity checks through VPN. Current status below, followed by new check settings.',log:'Service log',load:'Load',logHint:'Recent messages with key filtering. No profiles are displayed here.',watchdog:'Watchdog and inbox',watchdogHint:'Checks the local engine and processes inbox files about every 30 seconds while the service runs.',disable:'Disable',changePassword:'Change panel password',currentPassword:'Current password',newPassword:'New password · at least 12 characters',repeatPassword:'Repeat new password',savePassword:'Save password',footer:'Local. On your router.',enabled:'Enabled',disabled:'Disabled',empty:'No profiles yet. Open Profiles to import one.',noBackups:'No backups yet.',engine:'Engine available',unavailable:'Engine unavailable',stopped:'Service stopped',handshake:'Last handshake',received:'Received',sent:'Sent',never:'Not yet',restore:'Restore',working:'Applying…',confirm:'Apply this action? ',confirmImport:'Replace/import this profile: ',confirmRestore:'Restore this backup: ',choose:'Choose a file OR paste a key.',size:'Maximum file size is 4 MiB.',mismatch:'Passwords do not match.',updated:'Updated ',success:'Completed. Verify handshake and PingCheck.',error:'Unable to reach the panel. Check its address and router connection.'};
const ru = {enabled:'Включён',disabled:'Выключен',empty:'Профилей пока нет. Откройте «Профили» для импорта.',noBackups:'Резервных копий пока нет.',engine:'Движок доступен',unavailable:'Движок недоступен',stopped:'Служба остановлена',handshake:'Последний handshake',received:'Получено',sent:'Отправлено',never:'Ещё не было',restore:'Восстановить',working:'Применение…',confirm:'Выполнить действие? ',confirmImport:'Импортировать/заменить профиль: ',confirmRestore:'Восстановить резервную копию: ',choose:'Выберите файл ИЛИ вставьте ключ.',size:'Максимальный размер файла — 4 МиБ.',mismatch:'Пароли не совпадают.',updated:'Обновлено ',success:'Готово. Проверьте handshake и PingCheck.',error:'Нет связи с панелью. Проверьте адрес и подключение к роутеру.'};
Object.assign(en,{pingInterface:'VPN interface',pingDefaults:'These are recommended values for a new check, not the current settings. Apply replaces the check assigned to this VPN only.',pingHost:'IPv4 test address',pingInterval:'Interval, seconds',pingTimeout:'Timeout, seconds',pingFails:'Failures before disabling',pingSuccess:'Successes before recovery',pingMode:'Probe method',pingBehavior:'For TCP, choose a host that accepts connections on port 443. For ICMP, choose a host that replies to ping.',pingApply:'Enable / apply',pingDisable:'Disable check',pingSaveHint:'Use the button below to retain changes after reboot. It saves the entire current firmware configuration, including changes outside this panel.',pingSave:'Save router configuration',pingConfirm:'Replace the PingCheck settings for ',pingSaveConfirm:'Save the entire current router configuration, including changes outside this panel?',pingNone:'No managed VPN interface. Start VPN first.'});
Object.assign(ru,{pingConfirm:'Заменить настройки PingCheck для ',pingSaveConfirm:'Сохранить всю текущую конфигурацию роутера, включая изменения вне этой панели?',pingNone:'Нет управляемого VPN-интерфейса. Сначала запустите VPN.'});
Object.assign(en,{connected:'Connected',disconnected:'Disconnected',unverified:'Connection not verified',partial:'Some tunnels unavailable',rename:'Rename',renamePrompt:'Display name (1–64 Latin letters, digits, spaces, dot, dash or underscore). Profile filename stays unchanged:',profileId:'Profile file: ',checkNeeded:'Enable PingCheck in Diagnostics to verify connectivity.'});
Object.assign(ru,{connected:'Подключено',disconnected:'Отключено',unverified:'Связь не проверена',partial:'Часть туннелей недоступна',rename:'Переименовать',renamePrompt:'Отображаемое имя (1–64: латиница, цифры, пробелы, точка, дефис или подчёркивание). Имя файла профиля не меняется:',profileId:'Файл профиля: ',checkNeeded:'Для проверки связи включите PingCheck в разделе «Диагностика».'});
Object.assign(en,{journal:'Log',addTunnel:'Add tunnel',close:'Close',displayName:'Tunnel name',nameRules:'Latin letters, digits, spaces, dot, dash or underscore. The profile filename stays unchanged.',deleteTunnel:'Delete tunnel',deleteHint:'The tunnel will be stopped and removed. A private backup remains on the router. Save router configuration after deletion.',deleteConfirm:'Delete this tunnel and its firmware interface? ',targetHint:'Replacement affects only the selected tunnel. New tunnels need a unique Latin name.',empty:'No tunnels yet. Add one on the Tunnels tab.',checkNeeded:'Enable PingCheck in this tunnel’s settings to verify connectivity.',tunnelSettings:'Tunnel settings',replaceKey:'Replace VPN key',createStart:'Create and start',tunnelStart:'Start',tunnelPause:'Pause',newHint:'Use a separate Amnezia client key for every tunnel. Routes and device policies are configured in Netcraze.',needsInterface:'Start this tunnel once to configure its name and PingCheck.'});
Object.assign(ru,{journal:'Журнал',addTunnel:'Добавить туннель',close:'Закрыть',displayName:'Название туннеля',nameRules:'Латиница, цифры, пробелы, точка, дефис или подчёркивание. Имя файла профиля не меняется.',deleteTunnel:'Удалить туннель',deleteConfirm:'Удалить этот туннель и его интерфейс в прошивке? ',empty:'Туннелей пока нет. Добавьте первый во вкладке «Туннели».',checkNeeded:'Для проверки связи включите PingCheck в настройках этого туннеля.',tunnelSettings:'Настройки туннеля',replaceKey:'Заменить ключ VPN',createStart:'Создать и запустить',tunnelStart:'Запустить',tunnelPause:'Приостановить',newHint:'Отдельный клиентский ключ Amnezia для каждого туннеля. Маршруты и политики устройств задаются в Netcraze.',needsInterface:'Сначала запустите туннель, чтобы настроить имя и PingCheck.'});
Object.assign(en,{appUpdate:'Application update',installedVersion:'Installed version',latestVersion:'Latest release',checkUpdate:'Check for updates',installUpdate:'Update',releaseDetails:'Release notes',updateHint:'GitHub updates retain keys and settings. The panel restarts; sign in again afterwards. VPN engine changes require a manual update.',updateConfirm:'Install this release from the project GitHub repository? The panel will restart: ',updateIdle:'No update running.',updateLatest:'The installed version is up to date.',updateAvailable:'An update is available.',updateReconnect:'Updating. Waiting for the panel to restart…',queued:'Queued',downloading:'Downloading',verifying:'Verifying package',preparing:'Preparing backup',installing:'Installing',restarting:'Restarting panel',rolling_back:'Restoring previous version',complete:'Update completed',failed:'Update failed',rolled_back:'Previous version restored',rollback_failed:'Restore failed. Use SSH and the update backup.',interrupted:'Update interrupted. Inspect the backup before retrying.',update_busy:'An application update is already running.',vpn_service_busy:'VPN service is busy. Try again later.',no_new_version:'No newer version to install.',check_update_first:'Check for updates first.',github_unavailable_check_network_ca_bundle:'Cannot reach GitHub. Check the router connection, clock and ca-bundle package.',release_assets_missing:'Release files are not yet available. Try checking again later.',engine_changed_manual_update_required:'This release changes VPN binaries. Nothing was installed; a manual update is required.',manual_update_required:'This release requires a manual update.',not_enough_storage:'Not enough free storage on /opt.',archive_checksum_mismatch:'Archive checksum mismatch. Nothing was installed.',file_checksum_mismatch:'Package file checksum mismatch. Nothing was installed.',unsafe_archive:'Unsafe archive rejected.',package_version_mismatch:'Package version mismatch.',interrupted_manual_recovery:'The update was interrupted during installation. Recover using the backup over SSH.',update_failed:'The update failed. Inspect its backup and worker log over SSH.',worker_start_failed:'Unable to start the update worker.',installation_not_started:'Installation could not start; application files were not changed.',panel_healthcheck_failed:'The panel did not pass its startup check.'});
Object.assign(ru,{appUpdate:'Обновление приложения',updateConfirm:'Установить этот релиз из GitHub проекта? Панель перезапустится: ',updateIdle:'Обновление не выполняется.',updateLatest:'Установлена актуальная версия.',updateAvailable:'Доступно обновление.',updateReconnect:'Идёт обновление. Ожидаю перезапуска панели…',queued:'В очереди',downloading:'Скачивание',verifying:'Проверка пакета',preparing:'Создание резервной копии',installing:'Установка',restarting:'Перезапуск панели',rolling_back:'Возврат предыдущей версии',complete:'Обновление завершено',failed:'Обновление не выполнено',rolled_back:'Предыдущая версия восстановлена',rollback_failed:'Восстановление не удалось. Нужен доступ по SSH и резервная копия обновления.',interrupted:'Обновление прервано. Проверьте резервную копию перед повторной попыткой.',update_busy:'Уже выполняется обновление приложения.',vpn_service_busy:'VPN-служба занята. Повторите позже.',no_new_version:'Более новой версии для установки нет.',check_update_first:'Сначала проверьте обновления.',github_unavailable_check_network_ca_bundle:'Нет связи с GitHub. Проверьте подключение роутера, время и пакет ca-bundle.',release_assets_missing:'Файлы релиза ещё недоступны. Повторите проверку позже.',engine_changed_manual_update_required:'В релизе изменены бинарники VPN. Ничего не установлено; требуется ручное обновление.',manual_update_required:'Этот релиз требует ручного обновления.',not_enough_storage:'Недостаточно свободного места на накопителе /opt.',archive_checksum_mismatch:'Контрольная сумма архива не совпала. Ничего не установлено.',file_checksum_mismatch:'Контрольные суммы файлов не совпали. Ничего не установлено.',unsafe_archive:'Небезопасный архив отклонён.',package_version_mismatch:'Версия пакета не совпадает с релизом.',interrupted_manual_recovery:'Обновление прервано во время установки. Требуется восстановление из копии через SSH.',update_failed:'Обновление не выполнено. Проверьте резервную копию и журнал обновления через SSH.',worker_start_failed:'Не удалось запустить процесс обновления.',installation_not_started:'Установка не началась; файлы приложения не изменены.',panel_healthcheck_failed:'Панель не прошла проверку после запуска.'});
Object.assign(en,{backupTunnel:'Backup tunnel',backupNone:'No backup',backupSave:'Save backup',backupHintText:'When this tunnel is unavailable, traffic temporarily uses the backup. Keep managing routes and policies in the router settings.',backupRequirements:'Both tunnels must be running with PingCheck. Return to the primary after 30 seconds of stable availability. This setting is saved automatically.',backupVia:'Traffic uses backup: ',backupReady:'Backup selected: ',backupWaiting:'Backup unavailable; original routing retained.',failover_saved:'Backup setting saved.',failover_cycle:'A tunnel cannot back up itself or form a backup cycle.',failover_unknown_backup:'Choose an existing VPN tunnel.',failover_ping_required:'Configure PingCheck for both tunnels first.',failover_no_routes:'No supported routes or explicit policy entries use this tunnel yet. Configure routing in Netcraze first.',failover_unsupported_route:'This tunnel has a routing rule that cannot be switched safely. No routing changes were made.',failover_route_conflict:'Routing changed outside the panel or has conflicting rules. Automatic switching is paused; inspect the router configuration.',failover_invalid_state:'Cannot read backup settings or recovery journal. Inspect router state.',failover_apply_failed:'The router did not confirm switching routes.',failover_restore_failed:'Original routing could not be restored. The recovery journal has been retained.',failover_save_blocked:'Temporary backup routing is active. Wait for the primary to recover or disable backup before saving router configuration.',failover_ping_in_use:'Remove backup assignments involving this tunnel before disabling PingCheck.',failover_tunnel_in_use:'Remove backup assignments involving this tunnel before deleting it.'});
Object.assign(ru,{backupTunnel:'Резервный туннель',backupNone:'Без резерва',backupSave:'Сохранить резерв',backupVia:'Трафик через резерв: ',backupReady:'Выбран резерв: ',backupWaiting:'Резерв недоступен; сохранена исходная маршрутизация.',failover_saved:'Настройка резерва сохранена.',failover_cycle:'Нельзя назначить туннель резервом самому себе или создать цикл резервирования.',failover_unknown_backup:'Выберите существующий VPN-туннель.',failover_ping_required:'Сначала настройте PingCheck у обоих туннелей.',failover_no_routes:'Пока нет поддерживаемых маршрутов или явных правил политики через этот туннель. Задайте маршрутизацию в Netcraze.',failover_unsupported_route:'Есть правило маршрутизации, которое нельзя безопасно переключить. Маршрутизация не изменена.',failover_route_conflict:'Правила роутера изменены вне панели или конфликтуют. Автопереключение приостановлено; проверьте настройки роутера.',failover_invalid_state:'Не удалось прочитать настройки резерва или журнал восстановления. Проверьте состояние роутера.',failover_apply_failed:'Роутер не подтвердил переключение маршрутов.',failover_restore_failed:'Не удалось восстановить исходные правила. Журнал восстановления сохранён.',failover_save_blocked:'Сейчас действует временная маршрутизация через резерв. Дождитесь восстановления основного или отключите резерв перед сохранением конфигурации роутера.',failover_ping_in_use:'Сначала уберите назначения резерва с участием этого туннеля, затем отключайте PingCheck.',failover_tunnel_in_use:'Сначала уберите назначения резерва с участием этого туннеля, затем удаляйте его.'});
const original=new Map([...document.querySelectorAll('[data-i18n]')].map(el=>[el,el.textContent]));
en.failover_backup_coverage='The backup profile does not allow all required IPv4 destinations. DNS routes and policies require AllowedIPs 0.0.0.0/0.';
ru.failover_backup_coverage='Профиль резерва не разрешает все нужные IPv4-адреса. Для DNS-маршрутов и политик нужен AllowedIPs 0.0.0.0/0.';
const t=key=>(lang==='en'?en[key]:ru[key])||key;
ru.retry_update='Загрузка прервалась до установки. Проверьте обновления и повторите попытку.';
en.retry_update='The download stopped before installation. Check for updates and try again.';
Object.assign(ru,{apply:'Проверить и применить',service_restart_failed:'Не удалось перезапустить службы. Проверьте панель и watchdog по SSH.',updateWaitTimeout:'Панель не подтвердила результат обновления. Проверьте связь с роутером и обновите страницу.'});
Object.assign(en,{service_restart_failed:'Service restart failed. Check the panel and watchdog over SSH.',updateWaitTimeout:'Update result unavailable. Check your connection to the router and reload the page.'});
let selected=null,creating=false,updateInfo=null,updateTimer=null,backupDirty=false;
function node(tag,text,cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;}
function notice(text,error=false){$('notice').textContent=text;$('notice').classList.toggle('error',error);$('notice').hidden=false;}
function showView(id){document.querySelectorAll('.view').forEach(el=>el.hidden=el.id!==id);document.querySelectorAll('.tab').forEach(el=>el.classList.toggle('active',el.dataset.view===id));}
function closeEditor(){selected=null;creating=false;$('tunnel-editor').hidden=true;$('profile-key').value='';$('profile-file').value='';}
function current(){return state?.tunnels.find(x=>x.profile===selected);}
function signedIn(yes){
 $('login').hidden=yes;$('dashboard').hidden=!yes;$('logout').hidden=!yes;
 if(!yes){
  csrf='';state=null;updateInfo=null;closeEditor();
  clearTimeout(pollTimer);clearTimeout(updateTimer);updateTimer=null;
  $('service-log').textContent='—';
  for(const id of ['current-password','new-password','repeat-password'])$(id).value='';
 }
}
async function api(path,data){const response=await fetch(path,{method:data?'POST':'GET',credentials:'same-origin',headers:data?{'Content-Type':'application/json','X-CSRF-Token':csrf}:{},body:data?JSON.stringify(data):undefined,cache:'no-store'});const result=await response.json();if(!response.ok){if(response.status===401)signedIn(false);throw Error(result.error?t(result.error):t('error'));}return result;}
async function perform(fn){if(busy)return;busy=true;updateButtons();try{await fn();}catch(error){notice(error.message||t('error'),true);try{await refresh();}catch{}}finally{busy=false;updateButtons();}}
function updateButtons(){
 document.querySelectorAll('button,input,textarea,select').forEach(el=>el.disabled=busy);
 if(!state)return;
 const updating=Boolean(state.update?.active);
 if(updating)document.querySelectorAll('button,input,textarea,select').forEach(el=>{if(!['logout','language','refresh'].includes(el.id)&&!el.dataset.view)el.disabled=true;});
 const awaitingEngine=tunnel=>state.sampling&&state.started&&tunnel.interface&&!tunnel.paused&&!tunnel.stopped&&tunnel.engine==null;
 const rules={up:state.running||state.tunnels.some(awaitingEngine),stop:!state.started,enable:state.enabled,disable:!state.enabled};
 for(const [action,disabled] of Object.entries(rules)){const el=document.querySelector('[data-action="'+action+'"]');if(el)el.disabled=busy||updating||state.busy||disabled;}
 for(const el of document.querySelectorAll('[data-tunnel-action]')){const tunnel=state.tunnels.find(x=>x.profile===el.dataset.name);el.disabled=busy||updating||state.busy||!tunnel||(el.dataset.tunnelAction==='tunnel-up'?tunnel.active||awaitingEngine(tunnel):(!state.started||!tunnel.interface||tunnel.paused||tunnel.stopped));}
 $('check-update').disabled=busy||updating;
 $('install-update').disabled=busy||updating||!updateInfo?.available||Boolean(updateInfo.manual_recovery);
 $('failover-form').querySelector('button').disabled=busy||updating||state.busy;
}
function translate(){document.documentElement.lang=lang;$('language').textContent=lang==='ru'?'EN':'RU';for(const [el,text] of original)el.textContent=lang==='en'?(en[el.dataset.i18n]||text):text;if(state)render(state);}
function bytes(n){if(n==null)return '—';for(const unit of ['B','KiB','MiB','GiB','TiB']){if(n<1024||unit==='TiB')return `${n.toFixed(n<10?1:0)} ${unit}`;n/=1024;}}
Object.assign(ru,{peerResponded:'VPN-сервер ответил недавно',engineUnavailable:'Движок недоступен',probeFailed:'PingCheck не прошёл',linkDown:'Netcraze сообщает об отключении',noHandshake:'Ожидание handshake',sampling:'Обновляем показания…'});
Object.assign(en,{peerResponded:'VPN peer responded',engineUnavailable:'Engine unavailable',probeFailed:'PingCheck failed',linkDown:'Netcraze reports link down',noHandshake:'Awaiting handshake',sampling:'Refreshing measurements…'});
Object.assign(ru,{onBackup:'На резерве',failover_journal_too_large:'Список изменений слишком велик для журнала восстановления.'});
Object.assign(en,{onBackup:'Using backup',failover_journal_too_large:'The route changes exceed the recovery journal limit.'});
function statusTag(tunnel){
 const onBackup=tunnel.via&&state.tunnels.some(x=>x.profile===tunnel.via&&x.health==='pass')&&!state.failover_error;
 return node('span',t(onBackup?'onBackup':tunnel.connection),'tag'+(onBackup||['connected','peerResponded'].includes(tunnel.connection)?'':' off'));
}
function openEditor(name){
 closeEditor();selected=name;creating=name===null;backupDirty=false;$('tunnel-editor').hidden=false;showView('tunnels');
 $('profile-name').value=creating?'':name;$('profile-name').readOnly=!creating;
 $('tunnel-label').value=current()?.name||name||'';
 $('ping-form').reset();
 renderEditor();$('tunnel-editor').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderEditor(){
 if($('tunnel-editor').hidden)return;
 const tunnel=current();if(!creating&&!tunnel){closeEditor();return;}
 $('editor-title').textContent=creating?t('addTunnel'):t('tunnelSettings')+' · '+tunnel.name;
 $('rename-card').hidden=creating||!tunnel?.interface;$('ping-settings').hidden=creating||!tunnel?.interface;$('delete-card').hidden=creating;
 $('failover-settings').hidden=creating||!tunnel?.interface;
 const choice=backupDirty?$('backup-tunnel').value:(tunnel?.backup||'');
 $('backup-tunnel').replaceChildren(new Option(t('backupNone'),''));
 for(const candidate of state.tunnels){if(candidate.profile!==selected&&candidate.interface)$('backup-tunnel').append(new Option(candidate.name,candidate.profile));}
 if(choice&&![...$('backup-tunnel').options].some(x=>x.value===choice))$('backup-tunnel').append(new Option(choice,choice));
 $('backup-tunnel').value=choice;
 const label=name=>state.tunnels.find(x=>x.profile===name)?.name||name;
 $('backup-status').textContent=state.failover_error?t(state.failover_error):tunnel?.via?t('backupVia')+label(tunnel.via):tunnel?.backup?(tunnel.health==='fail'?t('backupWaiting'):t('backupReady')+label(tunnel.backup)):t('backupNone');
 $('profile-settings').querySelector('h2').textContent=creating?t('addTunnel'):t('replaceKey');
 $('import-form').querySelector('button').textContent=creating?t('createStart'):t('apply');
 $('profile-settings').querySelectorAll('.card')[1].hidden=creating;
 $('ping-interface').value=tunnel?.interface||'';
 $('ping-target').textContent=tunnel?`${tunnel.name} · ${tunnel.interface||'—'}`:'';
 $('pingcheck').textContent=tunnel?`${tunnel.interface||'—'} · PingCheck ${tunnel.ping} · Netcraze ${tunnel.link}`:'—';
 $('backup-list').replaceChildren();const backups=state.backups.filter(x=>x.profile===selected);
 if(!backups.length)$('backup-list').append(node('p',t('noBackups'),'caption'));
 for(const backup of backups){const row=node('div',undefined,'backup-row'),button=node('button',t('restore'));row.append(node('small',new Date(backup.time*1000).toLocaleString(lang)),button);button.onclick=()=>{if(confirm(t('confirmRestore')+tunnel.name))perform(async()=>{notice((await api('/api/action',{action:'restore',backup:backup.id})).message);await refresh();});};$('backup-list').append(row);}
}
function render(s){
 renderUpdate(s.update);
 $('enabled-state').textContent=t(s.enabled?'enabled':'disabled');$('watchdog-state').textContent=t(s.watchdog?'enabled':'disabled');
 const states=new Set(s.tunnels.map(x=>x.connection));
 if(states.size>1){
  const responding=s.tunnels.filter(x=>x.connection==='connected'||x.connection==='peerResponded').length;
  $('connection-state').textContent=lang==='ru'?`Есть ответ: ${responding} из ${s.tunnels.length}`:`Responding: ${responding} of ${s.tunnels.length}`;
 }else{
  $('connection-state').textContent=t(s.tunnels[0]?.connection||'disconnected');
 }
 $('updated').textContent=s.sampling?t('sampling'):t('updated')+new Date().toLocaleTimeString(lang);
 $('overview-list').replaceChildren();$('tunnel-list').replaceChildren();
 if(!s.tunnels.length){$('overview-list').append(node('p',t('empty'),'muted'));$('tunnel-list').append(node('p',t('empty'),'muted'));}
 for(const tunnel of s.tunnels){
  const minimal=node('article',undefined,'card minimal-tunnel');minimal.append(node('h2',tunnel.name),statusTag(tunnel));$('overview-list').append(minimal);
  if(tunnel.via)minimal.append(node('small',t('backupVia')+(s.tunnels.find(x=>x.profile===tunnel.via)?.name||tunnel.via),'caption'));
  const card=node('article',undefined,'card'),heading=node('div',undefined,'tunnel-heading'),gear=node('button','⚙','gear');gear.setAttribute('aria-label',t('tunnelSettings')+' '+tunnel.name);gear.title=t('tunnelSettings');gear.onclick=()=>openEditor(tunnel.profile);heading.append(node('h2',tunnel.name),gear);card.append(heading,statusTag(tunnel),node('p',tunnel.interface||t('needsInterface'),'caption'));
  const controls=node('div',undefined,'buttons');for(const [action,label] of [['tunnel-up','tunnelStart'],['tunnel-down','tunnelPause']]){const button=node('button',t(label));button.dataset.tunnelAction=action;button.dataset.name=tunnel.profile;button.onclick=()=>perform(async()=>{notice((await api('/api/action',{action,name:tunnel.profile})).message);await refresh();});controls.append(button);}card.append(controls);
  if(tunnel.connection==='peerResponded'&&tunnel.health==='fail')card.append(node('p',t(tunnel.ping==='fail'?'probeFailed':'linkDown'),'caption'));
  const metrics=node('div',undefined,'metrics');for(const [label,value] of [['handshake',tunnel.handshake==null?'—':tunnel.handshake?new Date(tunnel.handshake*1000).toLocaleString(lang):t('never')],['received',bytes(tunnel.received)],['sent',bytes(tunnel.sent)]]){const metric=node('div',undefined,'metric');metric.append(node('strong',value),node('span',t(label)));metrics.append(metric);}card.append(metrics);$('tunnel-list').append(card);
 }
 renderEditor();updateButtons();
}
let pollTimer,refreshId=0;
function scheduleRefresh(delay){
 clearTimeout(pollTimer);
 pollTimer=setTimeout(()=>{
  if(!csrf)return;
  if(busy||updateTimer||document.hidden){scheduleRefresh(1500);return;}
  refresh().catch(error=>notice(error.message,true));
 },delay);
}
async function refresh(){
 if(!csrf)return;
 const session=csrf,id=++refreshId;
 clearTimeout(pollTimer);
 try{
  const result=await api('/api/status?view=panel');
  if(session===csrf&&id===refreshId){state=result;render(state);}
 }finally{
  if(session===csrf&&id===refreshId)scheduleRefresh(state?.sampling||state?.busy?1500:15000);
 }
}
$('language').onclick=()=>{lang=lang==='ru'?'en':'ru';localStorage.setItem('awg3-language',lang);translate();};
$('login-form').onsubmit=event=>{event.preventDefault();perform(async()=>{const password=$('password').value;$('password').value='';csrf=(await api('/api/login',{password})).csrf;signedIn(true);$('notice').hidden=true;await refresh();});};
$('logout').onclick=()=>perform(async()=>{await api('/api/logout',{});signedIn(false);$('notice').hidden=true;});
$('refresh').onclick=()=>perform(refresh);
for(const tab of document.querySelectorAll('[data-view]'))tab.onclick=()=>showView(tab.dataset.view);
for(const button of document.querySelectorAll('[data-action]'))button.onclick=()=>{if(confirm(t('confirm')+button.textContent))perform(async()=>{notice((await api('/api/action',{action:button.dataset.action})).message);await refresh();});};
$('new-tunnel').onclick=()=>openEditor(null);$('close-editor').onclick=closeEditor;
$('rename-form').onsubmit=event=>{event.preventDefault();const name=selected,label=$('tunnel-label').value.trim();if(!name)return;perform(async()=>{notice((await api('/api/action',{action:'rename',name,label})).message);await refresh();});};
$('import-form').onsubmit=event=>{
 event.preventDefault();const file=$('profile-file').files[0],key=$('profile-key').value.trim(),name=creating?$('profile-name').value.trim():selected,action=creating?'create':'import';
 if(!name)return;if(Boolean(file)===Boolean(key)){notice(t('choose'),true);return;}if(file&&file.size>4*1024*1024){notice(t('size'),true);return;}
 if(!confirm(t('confirmImport')+name))return;
 perform(async()=>{const raw=file?new Uint8Array(await file.arrayBuffer()):new TextEncoder().encode(key);if(raw.length>4*1024*1024)throw Error(t('size'));let binary='';for(let n=0;n<raw.length;n+=8192)binary+=String.fromCharCode(...raw.subarray(n,n+8192));const result=await api('/api/action',{action,name,data:btoa(binary)});$('profile-key').value='';$('profile-file').value='';notice(result.message);await refresh();openEditor(name);});
};
$('delete-tunnel').onclick=()=>{const tunnel=current();if(!tunnel||!confirm(t('deleteConfirm')+tunnel.name))return;perform(async()=>{notice((await api('/api/action',{action:'delete',name:tunnel.profile})).message);closeEditor();await refresh();});};
$('load-log').onclick=()=>perform(async()=>{$('service-log').textContent=(await api('/api/log')).log||'—';});
$('password-form').onsubmit=event=>{event.preventDefault();if($('new-password').value!==$('repeat-password').value){notice(t('mismatch'),true);return;}perform(async()=>{const result=await api('/api/password',{current:$('current-password').value,password:$('new-password').value});signedIn(false);notice(result.message);});};
$('ping-form').onsubmit=event=>{event.preventDefault();const iface=current()?.interface;if(!iface)return;if(!confirm(t('pingConfirm')+current().name+'?'))return;const body={action:'pingcheck-apply',interface:iface,mode:$('ping-mode').value,host:$('ping-host').value.trim(),'update-interval':Number($('ping-interval').value),timeout:Number($('ping-timeout').value),'max-fails':Number($('ping-fails').value),'min-success':Number($('ping-success').value)};perform(async()=>{notice((await api('/api/action',body)).message);await refresh();});};
$('ping-disable').onclick=()=>{const iface=current()?.interface;if(iface&&confirm(t('confirm')+$('ping-disable').textContent))perform(async()=>{notice((await api('/api/action',{action:'pingcheck-disable',interface:iface})).message);await refresh();});};
$('backup-tunnel').onchange=()=>{backupDirty=true;};
$('failover-form').onsubmit=event=>{event.preventDefault();const name=selected,backup=$('backup-tunnel').value||null;if(!name)return;perform(async()=>{const result=await api('/api/action',{action:'failover-set',name,backup});backupDirty=false;notice(t(result.message));await refresh();});};
$('firmware-save').onclick=$('ping-save').onclick=()=>{if(confirm(t('pingSaveConfirm')))perform(async()=>notice((await api('/api/action',{action:'pingcheck-save'})).message));};
function renderUpdate(info){
 if(!info)return;updateInfo=info;
 $('installed-version').textContent='v'+info.current;$('latest-version').textContent=info.latest||'—';
 const progress=info.progress||{},phase=progress.phase||'idle';
 let message=phase==='idle'?t(info.latest?(info.available?'updateAvailable':'updateLatest'):'updateIdle'):t(phase);
 if(phase==='interrupted'&&progress.error)message=t(progress.error);
 else if(progress.error&&progress.error!==phase)message+=' · '+t(progress.error);
 if(progress.backup)message+=' · '+progress.backup;
 if(info.available&&!info.active&&phase!=='idle'&&phase!=='rollback_failed'&&phase!=='interrupted'){
  message=t('updateAvailable')+(phase==='complete'?'':' '+message);
 }
 $('update-progress').textContent=message;
 const link=$('release-link');link.hidden=!info.release_url;if(info.release_url)link.href=info.release_url;
 if(info.active)watchUpdate();
}
function watchUpdate(){
 if(updateTimer)return;
 const session=csrf,deadline=Date.now()+300000;
 async function poll(){
  if(csrf!==session)return;
  try{
   const response=await fetch('/api/update/status',{credentials:'same-origin',cache:'no-store',signal:window.AbortSignal?.timeout?.(10000)});
   if(csrf!==session)return;
   if(response.status===401){location.reload();return;}
   if(!response.ok)throw Error();
   const info=await response.json();
   if(csrf!==session)return;
   renderUpdate(info);if(state)state.update=info;updateButtons();
   if(!info.active){
    updateTimer=null;
    if(info.progress?.phase==='complete'){location.reload();return;}
    notice($('update-progress').textContent,true);
    scheduleRefresh(1500);return;
   }
  }catch{if(csrf===session)notice(t('updateReconnect'));}
  if(csrf!==session)return;
  if(Date.now()>=deadline){
   updateTimer=null;notice(t('updateWaitTimeout'),true);scheduleRefresh(1500);return;
  }
  updateTimer=setTimeout(poll,2000);
 }
 updateTimer=setTimeout(poll,2000);
}
$('check-update').onclick=()=>perform(async()=>{const info=await api('/api/action',{action:'update-check'});if(state)state.update=info;renderUpdate(info);$('notice').hidden=true;});
$('install-update').onclick=()=>{if(!updateInfo?.available||!confirm(t('updateConfirm')+updateInfo.latest))return;const version=updateInfo.latest;perform(async()=>{const info=await api('/api/action',{action:'update-start',version});if(state)state.update=info;renderUpdate(info);notice(t('updateReconnect'));watchUpdate();});};
translate();
(async()=>{try{csrf=(await api('/api/session')).csrf;}catch{signedIn(false);return;}signedIn(true);refresh().catch(error=>notice(error.message,true));})();
