# 对线性泛函 $y\mapsto\langle uy,x\rangle$ 用 Riesz
`imp.fa-riesz-adjoint` · 推出 · strong 边 · 根 `../`

`thm.riesz-hilbert` Riesz 表示定理（Hilbert 空间） + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `prop.operator-norm` 算子范数与最小有界常数 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 → `thm.adjoint-hilbert` Hilbert 空间上伴随的存在与范数

**线性。** $\varphi_{ax+bx'}(y)=\langle uy,ax+bx'\rangle=\bar a\langle uy,x\rangle+\bar b\langle uy,x'\rangle=\langle y,au^*x+bu^*x'\rangle$（第二变元共轭线性），由表示的唯一性 $u^*(ax+bx')=au^*x+bu^*x'$。

> 续见 proofs/imp.fa-riesz-adjoint.3.md
