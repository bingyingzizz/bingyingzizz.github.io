# 用侧域的相互包含比较代表零链
`imp.prime-end-neighborhoods` · 推出 · strong 边 · 根 `../`

`def.prime-end` 素端 + `def.topology-base` 基与子基 + `def.equivalence-relation` 等价关系 → `prop.prime-end-neighborhoods` 素端的邻域与印象

**比较侧域。** 记两条零链的侧域依次为 $U_n,V_m$。等价意味着对每个 $n$ 都有某个 $m$ 使 $V_m\subseteq U_n$，反向也成立。自反性和对称性直接成立。若再有一条与第二条等价的零链，则对上述 $m$ 又能找到第三条链的侧域 $W_k\subseteq V_m$，于是 $W_k\subseteq U_n$。反向同理，得到传递性。

**印象。** 从 $V_m\subseteq U_n$ 得 $\overline{V_m}\subseteq\overline{U_n}$。因而属于所有 $\overline{V_m}$ 的点属于每一个 $\overline{U_n}$。交换两列即得两闭包交集相等。

> 续见 proofs/imp.prime-end-neighborhoods.2.md
