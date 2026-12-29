# 构造分式等价类并验证泛性质
`imp.commutative-ring-localization` · 推出 · strong 边 · 根 `../`

`def.ring-localization` 交换环的局部化 + `def.ring` 环 + `def.ring-hom` 环同态 + `def.equivalence-relation` 等价关系 + `def.multiplicative-subset` 乘性子集 → `prop.commutative-ring-localization` 环局部化的良定义与泛性质

定义 $a/s\mapsto f(a)f(s)^{-1}$。若 $u(ta-sb)=0$，则可消去可逆元 $f(u)$，得到 $f(t)f(a)=f(s)f(b)$。两边乘以 $f(st)^{-1}$ 即知映射良定义

> 续见 proofs/imp.commutative-ring-localization.7.md
