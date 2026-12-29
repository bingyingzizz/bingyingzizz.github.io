# 构造平衡映射作商的逆
`imp.tensor-right-exact` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `def.exact-sequence` 一般正合列 + `def.flat-module` 平坦模 → `prop.tensor-right-exact` 张量函子右正合

**中间正合。** 记 $I = \operatorname{im}(f \otimes 1)$。由`prop.tensor-bifunctor`的函子性，$(g \otimes 1)(f \otimes 1) = (g f) \otimes 1 = 0$，故 $g \otimes 1$ 诱导 $\bar g : (M \otimes_{R} N)/I \to M_{2} \otimes_{R} N$。构造其逆：令 $B(m_{2}, n) = [m \otimes n]$，其中 $g m = m_{2}$。良定义：另一原像 $m'$ 满足 $m - m' = f m_{1}$，$f m_{1} \otimes n \in I$。$B$ 双加性且平衡（$m r$ 是 $m_{2} r$ 的原像），由`prop.balanced-tensor-universal`得 $h : M_{2} \otimes_{R} N \to (M \otimes_{R} N)/I$。$h \bar g$ 与 $\bar g h$ 在纯张量上都是恒等，故互逆。于是 $\ker(g \otimes 1) = I$。

> 续见 proofs/imp.tensor-right-exact.3.md
