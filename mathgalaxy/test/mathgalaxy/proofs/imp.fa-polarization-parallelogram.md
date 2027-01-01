# 由平行四边形法则证明 $B(x,y)=\frac14(\|x+y\|^2-\|x-y\|^2)$ 双线性，再按极化造复内积
`imp.fa-polarization-parallelogram` · 推出 · strong 边 · 根 `../`

`thm.polarization` 极化恒等式 + `def.inner-product` 内积 + `def.norm` 范数 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.parallelogram-inner-product` 平行四边形法则

**必要性。** 若 $\|x\|^2=\langle x,x\rangle$，展开 $\|x\pm y\|^2=\|x\|^2\pm2\operatorname{Re}\langle x,y\rangle+\|y\|^2$，相加即平行四边形法则。

**充分性。** 设范数满足平行四边形法则 $\|a+b\|^2+\|a-b\|^2=2\|a\|^2+2\|b\|^2$。令 $B(x,y)=\frac14(\|x+y\|^2-\|x-y\|^2)$。

> 续见 proofs/imp.fa-polarization-parallelogram.2.md
