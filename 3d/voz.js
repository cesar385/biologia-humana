// Entiende las órdenes habladas. entiende(texto) devuelve null (no lo llamaron), true (lo llamaron, sin orden clara) o [orden, valor].
const limpiaTxt=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const LLAMA=/\b(?:[jyhgc]h?[ae]r?[vb]i[sz]?|ll?ar[vb]is|jar[vb]e?is|yar[vb]i|asistente|holograma)\b/;
const PARTES=[[/tricuspide/,'tricuspide'],[/mitral|bicuspide/,'mitral'],[/valvula pulmonar/,'v_pulmonar'],[/valvula aortica/,'v_aortica'],[/auricula derecha/,'AD'],[/auricula izquierda/,'AI'],[/ventriculo derecho/,'VD'],[/ventriculo izquierdo/,'VI'],[/tabique/,'tabique'],[/papilar|cuerdas tendinosas/,'papilares'],
 [/espacio alveolar/,'aire'],[/tipo (?:i|1|uno)\b/,'t1'],[/tipo (?:ii|2|dos)\b|surfactante/,'t2'],[/macrofago/,'mac'],[/capilar/,'cap'],[/membrana respiratoria/,'mem'],[/bronquiolo/,'bro']];
const ORG=[[/venas? pulmonar/,'venas_pulm'],[/(?:tronco|arterias?) pulmonar/,'pulmonar'],[/venas? cavas?/,'cavas'],[/porta\b/,'porta'],[/aorta/,'aorta'],[/carotida/,'carotidas'],[/arterias? renal/,'renales'],[/epiglotis/,'epiglotis'],[/laringe/,'laringe'],[/traquea/,'traquea'],[/bronquios?\b/,'bronquios'],[/pulmon(?:es)?\b/,'pulmones'],[/diafragma/,'diafragma'],[/bulbo/,'bulbo'],[/protuberancia|\bpuente/,'puente'],[/medula/,'medula'],[/frenico/,'frenico'],[/hipotalamo/,'hipotalamo'],[/hipofisis|pituitaria/,'hipofisis'],[/tiroides/,'tiroides'],[/suprarrenal|adrenal/,'suprarrenales'],[/\btimo\b/,'timo'],[/\bbazo\b|\bvaso\b/,'bazo'],[/higado/,'higado'],[/pancreas/,'pancreas'],[/estomago/,'estomago'],[/intestino/,'delgado'],[/rinon/,'rinones'],[/esternon/,'esternon'],[/costilla/,'costillas'],[/pantorrilla|gemelos|soleo/,'pantorrilla']];
const SI=[[/nervios/,'Nervioso'],[/endocrin/,'Endocrino'],[/urinari|excretor/,'Urinario'],[/digestiv/,'Digestivo'],[/tegument|\bpiel\b/,'Tegumentario'],[/linfatic|inmun/,'Linfático'],[/muscular|musculos/,'Muscular'],[/esquelet|huesos/,'Esquelético'],[/reproduct/,'Reproductor'],[/mi tema|circulatorio|cardiovascular|respiratorio/,'Solo mi tema']];
function entiende(t){t=limpiaTxt(t);const m=t.match(LLAMA);if(!m)return null;const q=t.slice(m.index+m[0].length).trim();if(!q)return true;const h=r=>r.test(q),b=l=>l.find(([r])=>r.test(q))?.[1];
 const p=b(PARTES),o=b(ORG);
 if(h(/explic|que es|que hace|para que sirve|contame (?:de|sobre)/)){if(p)return['explica',['parte',p]];if(o)return['explica',['organo',o]];if(h(/corazon/))return['explica',['organo','corazon']]}
 if(h(/nombre|etiqueta|modo mudo/))return['nombres',!h(/ocult|sac[aá]|escond|sin |quit|borr|mudo/)];
 if(h(/\bpiel\b/)&&h(/ocult|sac|quit|sin /))return['piel',false];if(h(/\bpiel\b/)&&h(/\bpon|agreg|con /))return['piel',true];
 if(h(/manos/))return['manos',!h(/quiet|paus|desactiv|apag|par[ae]/)];
 if(h(/hemorragia|\bcaso\b/))return['hemorragia'];
 if(h(/cerr|cierr/))return['abre',0];if(h(/\babr|abier|por dentro/)&&!h(/alveolo/))return['abre',58];
 if(h(/siguiente|avanz|proximo|segui\b|continu/))return['siguiente'];if(h(/anterior|atras|volve\b/)&&!h(/de atras|cuerpo/))return['anterior'];
 if(h(/globulo|recorrido|circuito|vuelta/)&&!h(/da(?:lo|te|r)? vuelta|media vuelta/))return['recorrido'];
 if(h(/acerc|\bzoom|agrand|mas cerca|ampli/))return['zoom',1.6];if(h(/alej|achic|mas lejos/))return['zoom',.62];
 if(h(/espalda|de atras|posterior|da(?:lo|te|r)? vuelta|media vuelta/))return['vista','e'];if(h(/perfil|costado/))return['vista','p'];if(h(/de frente|al frente/))return['vista','f'];
 if(h(/callate|silencio|no hables/))return['callate'];if(h(/habla\b|podes hablar/))return['habla'];
 if(h(/\bgir|\brot/)&&!h(/dej|\bpar[ae]|no /))return['gira',true];if(h(/\bpar[ae]\b|quiet|deten|\bfren[ae]|dej[ae] de/))return['gira',false];
 if(h(/limpi/))return['limpia',true];if(h(/botones|controles/))return['limpia',false];if(h(/ayuda/))return['ayuda'];
 if(p)return['parte',p];if(h(/sistema|aparato/)){const s=b(SI);if(s)return['sistema',s]}if(o)return['organo',o];if(h(/alveolo/))return['alveolo'];if(h(/corazon/))return['corazon'];const s=b(SI);if(s)return['sistema',s];if(h(/cuerpo|inicio|todo/))return['cuerpo'];return true}
