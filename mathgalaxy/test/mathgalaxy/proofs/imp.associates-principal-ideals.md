# 乘以单位与非零元消去
`imp.associates-principal-ideals` · 推出 · strong 边 · 根 `../`

`def.associate-elements` 相伴元 + `def.domain-divisibility` 整环中的整除 + `def.ring-unit` 环的可逆元 + `def.principal-ideal` 主理想 + `prop.domain-cancellation` 整环的消去律 + `def.poset` 偏序集 → `prop.associates-principal-ideals` 相伴元的主理想判据

若 $a=ub$ 且 $u$ 可逆，则 $b=u^{-1}a$，所以两个主理想相等。主理想相等显然等价于相互整除。反过来，若 $a=cb$ 且 $b=da$，当 $a=0$ 时 $b=0$，二者以单位 $1$ 相伴；否则 $a=cda$，由整环的消去律得 $cd=1$，故 $c$ 是单位。

相伴的自反性由 $1$、对称性由单位的逆、传递性由单位的积得到。若把代表元换成相伴元，整除关系不变：$b=ac$ 与 $a'=ua,b'=vb$ 给出 $b'=a'(vu^{-1}c)$，反向同理。整除自反且传递，相伴判据给出商集上的反对称性，故诱导偏序。任意元素整除零，因此零的相伴类最大。
