# 由结合律和逆元推导消去律、逆公式与整数幂法则
`imp.group-basic` · 推出 · strong 边 · 根 `../`

`def.group` 群 + `def.group-power` 群的整数幂 + `thm.induction` 归纳原理与递推定义 → `prop.group-basic` 群的基本性质

若 $e,e'$ 都是单位元，则 $e=ee'=e'$。若 $x,y$ 都是 $a$ 的逆元，则 $x=x(ay)=(xa)y=y$。

**(i)** 若 $ab = ac$，两边左乘 $a^{-1}$：$a^{-1}(ab) = a^{-1}(ac)$，由结合律得 $b = c$。右消去对称。

**(ii)** $(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aea^{-1} = aa^{-1} = e$，同理 $(b^{-1}a^{-1})(ab) = e$，由逆元唯一得 $(ab)^{-1} = b^{-1}a^{-1}$。

$a^{-1}$ 的逆是 $a$ 由 $a^{-1}a=aa^{-1}=e$ 及逆元唯一性得到；

$e^{-1} = e$ 同理。

> 续见 proofs/imp.group-basic.2.md
