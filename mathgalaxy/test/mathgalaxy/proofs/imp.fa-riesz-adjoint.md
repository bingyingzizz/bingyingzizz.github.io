# 对线性泛函 $y\mapsto\langle uy,x\rangle$ 用 Riesz
`imp.fa-riesz-adjoint` · 推出 · strong 边 · 根 `../`

`thm.riesz-hilbert` Riesz 表示定理（Hilbert 空间） + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `prop.operator-norm` 算子范数与最小有界常数 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 → `thm.adjoint-hilbert` Hilbert 空间上伴随的存在与范数

**存在。** 固定 $x\in K$，令 $\varphi_x(y):=\langle u(y),x\rangle_K$。内积对第一变元线性，故这是关于 $y$ 的线性泛函。由 Cauchy–Schwarz 不等式及算子范数的定义，$|\varphi_x(y)|\le\|uy\|\,\|x\|\le\|u\|\,\|x\|\,\|y\|$，由有界线性映射的连续性知 $\varphi_x\in H^*$。由 Riesz 表示定理，存在唯一 $z\in H$ 使 $\varphi_x(y)=\langle y,z\rangle_H$。令 $u^*(x):=z$，则
$$\langle u^*(x),y\rangle_H=\overline{\langle y,z\rangle_H}=\overline{\langle u(y),x\rangle_K}=\langle x,u(y)\rangle_K.$$

> 续见 proofs/imp.fa-riesz-adjoint.2.md
