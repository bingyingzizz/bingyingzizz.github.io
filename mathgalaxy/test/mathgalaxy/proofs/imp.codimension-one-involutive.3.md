# 用括号公式比较对合性与外微分在核上的取值
`imp.codimension-one-involutive` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `prop.exterior-derivative-one-form` 一形式外微分的括号公式 + `prop.distribution-one-form-kernel` 余维一分布与一形式的核 → `prop.codimension-one-involutive` 余维一分布的对合判据

**(2) 与 (3) 等价。** 在点 $p$ 取 $z\in T_pM$ 使 $\omega_p(z)=1$，它与 $\mathcal D_p$ 的一组基合成 $T_pM$ 的基。三形式由它在这组基的三个不同向量上的取值决定。对任意 $w,u,v\in T_pM$，
$$(\omega\wedge\mathrm d\omega)_p(w,u,v)=\omega(w)\,\mathrm d\omega(u,v)-\omega(u)\,\mathrm d\omega(w,v)+\omega(v)\,\mathrm d\omega(w,u).$$
若三个向量都属于 $\mathcal D_p$，右边为零。若 $w=z$ 而 $u,v\in\mathcal D_p$，右边等于 $\mathrm d\omega_p(u,v)$。所以 $\omega\wedge\mathrm d\omega$ 在 $p$ 处为零，当且仅当 $\mathrm d\omega_p$ 在 $\mathcal D_p$ 上为零。∎
