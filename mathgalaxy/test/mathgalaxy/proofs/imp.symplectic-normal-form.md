# 逐对选取辛基向量，在正交补上归纳
`imp.symplectic-normal-form` · 推出 · strong 边 · 根 `../`

`def.symplectic-form` 辛形式 + `prop.alternating-sign` 交错性与置换变号 + `prop.form-splitting` 非退化子空间的正交分解 → `thm.symplectic-normal-form` 辛标准形定理

零维时取空基。若空间非零，选 $e\ne0$。由非退化性可取 $u$ 使 $\omega(e,u)\ne0$，令 $f=u/\omega(e,u)$。由交错性与置换变号，
$$\omega(ae+bf,e)=-b,\qquad \omega(ae+bf,f)=a.$$
故 $e,f$ 线性无关，且它们张成的平面 $H$ 非退化。由非退化子空间的正交分解，$V=H\oplus H^{\perp_\omega}$，正交补仍非退化。限制型仍交错，维数减少二。在正交补上归纳，添回这一对并把所有 $e_i$ 排在所有 $f_i$ 前面，就得到辛基。

> 续见 proofs/imp.symplectic-normal-form.2.md
