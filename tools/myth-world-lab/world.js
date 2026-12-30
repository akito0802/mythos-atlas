export const levels=[{id:'sky',name:'天空（ウラノス）',y:4,color:0x799cd8,description:'大地を覆う天空。神統記におけるガイアからの生成。',locator:'『神統記』126–128行'},{id:'earth',name:'大地（ガイア）',y:0,color:0x8ba46b,description:'神統記で初期に登場する大地。',locator:'『神統記』116–122行'},{id:'tartarus',name:'タルタロス',y:-4,color:0x8d5e6b,description:'深い場所に位置づけられる存在・領域。ここでは便宜的に地下層として図示。',locator:'『神統記』116–122、720–725行'}];export const source='https://sourcebooks.fordham.edu/ancient/hesiod-theogony-ex.asp';export function selectLevel(id){return levels.find(x=>x.id===id)??null;}
// Separate source-linked genealogy from schematic spatial levels.
export const genealogy=Object.freeze([{id:'gaia',name:'ガイア',x:0,y:3,parent:null,locator:'『神統記』116–122行'},{id:'ouranos',name:'ウラノス',x:-3,y:0,parent:'gaia',locator:'『神統記』126–128行'},{id:'ourea',name:'山々（ウーレア）',x:0,y:0,parent:'gaia',locator:'『神統記』129–130行'},{id:'pontos',name:'ポントス',x:3,y:0,parent:'gaia',locator:'『神統記』131–132行'}]);
export function genealogyEdges(){return genealogy.filter(n=>n.parent).map(n=>({from:genealogy.find(p=>p.id===n.parent),to:n}));}

export function relatedGenealogy(id){const node=genealogy.find(n=>n.id===id);if(!node)return [];return [...genealogy.filter(n=>n.id===node.parent).map(n=>({id:n.id,name:n.name,relation:'親'})),...genealogy.filter(n=>n.parent===id).map(n=>({id:n.id,name:n.name,relation:'子'}))];}

export function viewZoom(value){const n=Number(value);return Number.isFinite(n)?Math.max(75,Math.min(150,n))/100:1;}

// Index only the existing lab records; no additional historical assertions.
export function referenceRows(mode,query=''){const rows=mode==='cosmos'?levels:mode==='genealogy'?genealogy:[];const norm=x=>String(x).normalize('NFKC').trim().toLowerCase();const terms=norm(query).split(/\s+/).filter(Boolean);return rows.filter(r=>terms.every(t=>norm(r.name+' '+r.locator).includes(t))).map(r=>({id:r.id,name:r.name,locator:r.locator}));}
