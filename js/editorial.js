// Presentation rules apply only to the two textbooks. Preserve the source strings.
window.textbookEdition = function(p, render, escape) {
  const review = window.TEXTBOOK_REVIEW[p.id];
  if (!review) return null;
  const lexicon = [
    ['行列式','行列式'],['行列','矩阵'],['正則行列','可逆矩阵'],['逆行列','逆矩阵'],
    ['固有値','特征值'],['固有ベクトル','特征向量'],['対角化','对角化'],['直交','正交'],
    ['一次独立','线性无关'],['線形独立','线性无关'],['階数','秩'],['内積','内积'],
    ['極限','极限'],['微分可能','可微'],['偏微分','偏微分'],['広義積分','广义积分'],
    ['重積分','重积分'],['級数','级数'],['収束','收敛'],['発散','发散'],['曲率','曲率'],
    ['微分方程式','微分方程'],['初期条件','初始条件'],['境界条件','边界条件'],
    ['ラプラス変換','拉普拉斯变换'],['フーリエ変換','傅里叶变换'],['フーリエ級数','傅里叶级数'],
    ['変分','变分'],['汎関数','泛函'],['留数','留数'],['正則関数','全纯函数'],
    ['特異点','奇点'],['等角写像','保角映射'],['複素数','复数'],['実数','实数'],
    ['確率変数','随机变量'],['期待値','期望'],['分散','方差'],['共分散','协方差'],
    ['相関係数','相关系数'],['不偏分散','无偏方差'],['確率密度','概率密度'],['正規分布','正态分布']
  ];
  const terms=[...new Set(lexicon.filter(([jp])=>{
    if(jp==='行列')return p.qJp.replaceAll('行列式','').includes(jp);
    if(jp==='階数'&&p.module!=='M1')return false;
    if(jp==='発散'&&p.qJp.includes('発散定理'))return false;
    return p.qJp.includes(jp);
  }).map(([jp,zh])=>jp+' · '+zh))];
  const figureGroup=question=>{
    const images=review.figures.filter(x=>x.question===question);
    if(!images.length)return '';
    return '<div class="book-figures">'+images.map(({file,page},i)=>{
      const label=(question?'题图':'原书解答图')+' '+(i+1)+' · PDF 第 '+page+' 页';
      const src='data/figures/'+file;
      return `<figure><a href="${src}" target="_blank" rel="noopener"><img loading="lazy" src="${src}" alt="${escape(p.id)} ${label}"></a><figcaption>${label}</figcaption></figure>`;
    }).join('')+'</div>';
  };
  function format(text) {
    return text.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g,tex=>tex
      .replace(/\\leqq\b/g,'\\leq').replace(/\\geqq\b/g,'\\geq'));
  }
  function question(text) {
    if(text===p.qZh) text=text.replaceAll('傅立叶','傅里叶').replaceAll('本征值','特征值')
      .replaceAll('特征矢量','特征向量').replaceAll('可逆（正則）','可逆');
    return render(format(text));
  }
  function solution(){
    const template=document.createElement('template');
    template.innerHTML=render(format(p.ans));
    const nodes=Array.from(template.content.children);
    for(const el of nodes){
      if(el.matches('p') && /^\$\$[\s\S]+\$\$[.。．，,]*$/.test(el.textContent)){
        el.classList.add('equation-line');
        if(el.textContent.includes('\\boxed{')) el.classList.add('key-result');
      }
      if(el.matches('p') && /^(?:\([a-h1-9]\)|（[a-h1-9]）|【[^】]{1,14}】)/.test(el.textContent))
        el.classList.add('subpart');
    }
    // Split only at an existing argument transition, never inside math, code or a table.
    let size=0;
    for(const el of nodes){
      if(el.matches('h4,.subpart'))size=0;
      if(size>=320 && el.matches('p:not(.equation-line)')){
        const cue=el.textContent.trim();
        const label=/^(次に|続いて|一方|另一方面|接下来|再考虑)/.test(cue)?'进一步推导':
          /^(以上より|以上から|以上を|综上|综合以上|以上の結果)/.test(cue)?'汇总结论':
          /^(ここで|そこで|在此|此时|令 |代入|将上述)/.test(cue)?'代换与整理':'';
        if(label){
          const heading=document.createElement('h4'); heading.textContent=label;
          el.before(heading); size=0;
        }
      }
      size+=el.textContent.length;
    }
    const last=nodes.filter(el=>!el.matches('blockquote')).at(-1);
    if(last?.matches('.equation-line') && !last.textContent.includes('\\begin{aligned}') &&
       /^(したがって|よって|以上より|ゆえに|因此|所以|故|综上)/.test(last.previousElementSibling?.textContent||''))
       last.classList.add('key-result');
    const corrections=review.errata.map(msg=>'<p>'+escape(msg)+'</p>').join('');
    const log=`<details class="proof-log"><summary>校对记录 · ${review.check?'已复核结论':'待独立验算'} · ${review.status}</summary>
      <p>原题 PDF 第 ${p.pdfPage} 页，解答第 ${p.ansPdfPage} 页。页码定位不代表全文校定。</p>
      ${review.check?'<p><b>复核依据</b>　'+escape(review.check)+'</p>':''}
      ${corrections}${review.notes?'<p>另见解答内的原有校注，原书勘误归因仍需核实。</p>':!corrections?'<p>暂无单独勘误记录。</p>':''}</details>`;
    return '<div class="math-box edited-solution">'+template.innerHTML+'</div>'+figureGroup(false)+log;
  }
  return {question,solution,extra:figureGroup(true)+(terms.length?
    '<details class="proof-log"><summary>中日术语对照</summary><p>'+terms.join('　 /　 ')+'</p></details>':'')};
};

