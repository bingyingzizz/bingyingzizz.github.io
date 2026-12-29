# 开根吸收非零全纯因子
`imp.ramification-local-form` · 推出 · strong 边 · 根 `../`

`def.branched-cover` 分支覆盖 + `def.ramification-index` 分歧指数 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.inverse-function` 逆映射定理 → `prop.ramification-local-form` 分歧指数的局部标准形

**幂映射。** 固定 $w$，取 $u(0)$ 的一个 $e$ 次根 $a$，则 $a\ne0$。映射 $s\mapsto s^e$ 在 $a$ 处的导数 $ea^{e-1}$ 非零，由 `thm.inverse-function` 它在 $a$ 附近有光滑逆。逆映射的微分是复线性同构的逆，仍复线性，故逆映射全纯。把它与 $u$ 复合，得原点附近的全纯函数 $v$，满足 $v(0)=a$ 和 $v^e=u$。令 $z=t\,v(t)$，它在原点的导数为 $a\ne0$，同理有全纯的局部逆，所以是以 $q$ 为原点的坐标，并且 $w\circ p=z^e$。

> 续见 proofs/imp.ramification-local-form.4.md
