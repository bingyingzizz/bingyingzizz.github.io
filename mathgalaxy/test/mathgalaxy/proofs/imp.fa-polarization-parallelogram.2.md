# 由平行四边形法则证明 $B(x,y)=\frac14(\|x+y\|^2-\|x-y\|^2)$ 双线性，再按极化造复内积
`imp.fa-polarization-parallelogram` · 推出 · strong 边 · 根 `../`

`thm.polarization` 极化恒等式 + `def.inner-product` 内积 + `def.norm` 范数 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.parallelogram-inner-product` 平行四边形法则

*加法性。* 对 $\|x+x'+y\|^2+\|x+y-x'\|^2$ 与 $\|x-y+x'\|^2+\|x-y-x'\|^2$ 各用法则：
$$4B(x+x',y)+4B(x-x',y)=2\|x+y\|^2+2\|x'\|^2-2\|x-y\|^2-2\|x'\|^2=8B(x,y).$$
故 $B(x+x',y)+B(x-x',y)=2B(x,y)$。取 $x'=x$ 得 $B(2x,y)=2B(x,y)$（$B(0,y)=0$）；再把 $x,x'$ 换成 $\frac{a+b}2,\frac{a-b}2$ 得 $B(a,y)+B(b,y)=B(a+b,y)$。

> 续见 proofs/imp.fa-polarization-parallelogram.3.md
