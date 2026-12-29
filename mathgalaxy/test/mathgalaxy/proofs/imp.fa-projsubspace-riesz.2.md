# 在核的正交补中构造代表向量
`imp.fa-projsubspace-riesz` · 推出 · strong 边 · 根 `../`

`thm.projection-subspace` 闭子空间的正交投影 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `def.dual-banach` 连续对偶空间 + `prop.operator-norm` 算子范数与最小有界常数 + `def.conjugate-vector-space` 共轭向量空间 → `thm.riesz-hilbert` Riesz 表示定理（Hilbert 空间）

内积对第一变量线性。令 $y=\overline{\varphi(z)}\,z/\|z\|^2$，便有
$$\langle x,y\rangle=\lambda\langle z,y\rangle
=\lambda\varphi(z)=\varphi(x).$$
由 Cauchy–Schwarz 不等式和连续对偶上的算子范数定义，$\|\varphi\|\le\|y\|$。在 $y\ne0$ 时，取 $x=y/\|y\|$ 即达到等号。若 $y'$ 也表示 $\varphi$，则 $\langle x,y-y'\rangle=0$ 对所有 $x$ 成立，令 $x=y-y'$ 得 $y=y'$。最后，内积对第二变量共轭线性，故从 $y$ 到泛函的对应也是共轭线性的，在实空间中该对应本身线性；在复情形令 $J(\bar y)=\langle\cdot,y\rangle$，改变定义域

> 续见 proofs/imp.fa-projsubspace-riesz.3.md
