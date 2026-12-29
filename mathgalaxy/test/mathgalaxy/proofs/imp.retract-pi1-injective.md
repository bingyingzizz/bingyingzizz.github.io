# 对收缩等式取诱导同态
`imp.retract-pi1-injective` · 推出 · strong 边 · 根 `../`

`def.retraction` 收缩核 + `prop.induced-homomorphism` 诱导同态 → `prop.retract-pi1-injective` 收缩核的基本群单射

取收缩映射 $r:X\to A$。由 `def.retraction`，$r\circ i=\mathrm{id}_A$，特别地 $r(a)=a$，故 $i$ 与 $r$ 都把基点 $a$ 送到 $a$。由 `prop.induced-homomorphism` 的函子性，
$$r_*\circ i_*=(r\circ i)_*=(\mathrm{id}_A)_*=\mathrm{id}_{\pi_1(A,a)}.$$
若 $i_*(\xi)=i_*(\eta)$，两边作用 $r_*$ 得 $\xi=\eta$，故 $i_*$ 是单射。对任意 $\xi\in\pi_1(A,a)$ 有 $r_*(i_*(\xi))=\xi$，故 $r_*$ 是满射。
