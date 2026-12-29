# 对线性泛函 $y\mapsto\langle uy,x\rangle$ 用 Riesz
`imp.fa-riesz-adjoint` · 推出 · strong 边 · 根 `../`

`thm.riesz-hilbert` Riesz 表示定理（Hilbert 空间） + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `prop.operator-norm` 算子范数与最小有界常数 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 → `thm.adjoint-hilbert` Hilbert 空间上伴随的存在与范数

**有界与范数。** $\|u^*x\|=\|\varphi_x\|\le\|u\|\,\|x\|$，故 $\|u^*\|\le\|u\|$。另一方面 $\|uy\|^2=\langle uy,uy\rangle=|\langle u^*(uy),y\rangle|\le\|u^*(uy)\|\,\|y\|\le\|u^*\|\,\|uy\|\,\|y\|$。若 $uy\ne0$，约去 $\|uy\|$ 可得 $\|uy\|\le\|u^*\|\,\|y\|$。当 $uy=0$ 时这一估计也成立，故 $\|u\|\le\|u^*\|$。

**唯一。** 若 $v,v'$ 都满足定义式，则 $\langle(v-v')x,y\rangle=0$ 对一切 $y$，故 $v=v'$。$\blacksquare$

> 存在性只用了 $u$ 的线性与有界性（使 $\varphi_x$ 是有界线性泛函）和 $H$ 的 Riesz 表示定理。
