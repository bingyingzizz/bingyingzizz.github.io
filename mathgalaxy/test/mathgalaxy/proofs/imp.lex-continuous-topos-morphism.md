# 逐点 Kan 延拓化为滤过余极限
`imp.lex-continuous-topos-morphism` · 推出 · strong 边 · 根 `../`

`prop.continuous-functor-adjoint` 连续函子的层逆像 + `def.morphism-of-sites` 景的态射 + `def.topos-morphism` 拓扑斯的态射 + `prop.kan-extension-exists` 有余极限时 Kan 延拓总存在 + `prop.filtered-exact` 滤过余极限正合 + `thm.sheafification` 层化 + `thm.sheaf-descent` 层的下降条件 → `prop.lex-continuous-topos-morphism` 保有限极限的连续函子与景态射

**左正合性。** 由 `prop.continuous-functor-adjoint`，$f^{-1}=a'\operatorname{Lan}_{g^{\mathrm{op}}}i$。含入 $i$ 保持极限，由 `thm.sheafification`，$a'$ 保持有限极限，故只需看左 Kan 延拓。由 `prop.kan-extension-exists` 的逐点公式，它在 $X'$ 处的值是 $P(X)$ 沿逗号范畴 $X'\downarrow g$ 的反范畴所取的余极限，指标是箭头 $v:X'\to g(X)$。

> 续见 proofs/imp.lex-continuous-topos-morphism.2.md
