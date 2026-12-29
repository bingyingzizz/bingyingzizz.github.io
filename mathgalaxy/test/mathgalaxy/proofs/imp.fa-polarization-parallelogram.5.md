# 由平行四边形法则证明 $B(x,y)=\frac14(\|x+y\|^2-\|x-y\|^2)$ 双线性，再按极化造复内积
`imp.fa-polarization-parallelogram` · 推出 · strong 边 · 根 `../`

`thm.polarization` 极化恒等式 + `def.inner-product` 内积 + `def.norm` 范数 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 → `thm.parallelogram-inner-product` 平行四边形法则

$B(y,ix)=B(ix,y)=-B(x,iy)$）；因此 $\langle x,iy\rangle=\overline{\langle iy,x\rangle}=-i\langle x,y\rangle$，对第二变元共轭线性。

> 续见 proofs/imp.fa-polarization-parallelogram.6.md
