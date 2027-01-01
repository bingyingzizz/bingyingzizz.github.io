# 由平行四边形法则证明 $B(x,y)=\frac14(\|x+y\|^2-\|x-y\|^2)$ 双线性，再按极化造复内积
`imp.fa-polarization-parallelogram` · 推出 · strong 边 · 根 `../`

`thm.polarization` 极化恒等式 + `def.inner-product` 内积 + `def.norm` 范数 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.parallelogram-inner-product` 平行四边形法则

所以范数来自内积。再由极化恒等式，这个内积由原范数唯一确定。$\blacksquare$

> 先在实向量空间上恢复对称双线性型。复情形还要用乘以虚数单位保持范数这一性质来恢复虚部。
