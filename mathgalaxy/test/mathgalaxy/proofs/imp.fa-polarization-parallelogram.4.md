# 由平行四边形法则证明 $B(x,y)=\frac14(\|x+y\|^2-\|x-y\|^2)$ 双线性，再按极化造复内积
`imp.fa-polarization-parallelogram` · 推出 · strong 边 · 根 `../`

`thm.polarization` 极化恒等式 + `def.inner-product` 内积 + `def.norm` 范数 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 → `thm.parallelogram-inner-product` 平行四边形法则

*复情形。* 令 $\langle x,y\rangle:=B(x,y)+iB(x,iy)$，即取极化公式的右边 $\frac14\sum_{k=0}^3i^k\|x+i^ky\|^2$。因 $\|ix\|=\|x\|$，$B(ix,iy)=B(x,y)$。于是
- $\langle x,x\rangle=B(x,x)+iB(x,ix)=\|x\|^2$（由 $B(ix,iy)=B(x,y)$ 取 $y=ix$ 得 $B(x,ix)=B(ix,-x)=-B(ix,x)=-B(x,ix)$，故为 $0$）；
- 对第一变元可加、实齐次；$\langle ix,y\rangle=B(ix,y)+iB(ix,iy)=-B(x,iy)+iB(x,y)=i\langle x,y\rangle$，故复线性；
- $\langle y,x\rangle=B(y,x)+iB(y,ix)=B(x,y)-iB(x,iy)=\overline{\langle x,y\rangle}$（用 

> 续见 proofs/imp.fa-polarization-parallelogram.5.md
