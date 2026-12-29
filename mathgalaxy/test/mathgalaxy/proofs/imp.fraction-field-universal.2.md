# 用整环的消去律化简局部化
`imp.fraction-field-universal` · 推出 · strong 边 · 根 `../`

`prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.int-domain` 整环 + `def.multiplicative-subset` 乘性子集 + `def.field` 域 → `prop.fraction-field-universal` 分式域的构造与泛性质

由于 $\varphi$ 单射，$S$ 的像在 $K$ 中都可逆。局部化的泛性质给出唯一延拓。由 $a/s=(a/1)(s/1)^{-1}$ 得到所列公式，且其值为零只可能有 $a=0$，故延拓也是单射。

> 对整环 $A$，非零分母的分式满足 $a/s=b/t\iff at=bs$，构成域 $\operatorname{Frac}(A)$，且 $a\mapsto a/1$ 是嵌入。到域 $K$ 的单射环同态 $\varphi:A\to K$ 唯一延拓为域嵌入 $a/s\mapsto\varphi(a)\varphi(s)^{-1}$。
