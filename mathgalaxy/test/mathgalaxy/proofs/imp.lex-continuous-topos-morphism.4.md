# 逐点 Kan 延拓化为滤过余极限
`imp.lex-continuous-topos-morphism` · 推出 · strong 边 · 根 `../`

`prop.continuous-functor-adjoint` 连续函子的层逆像 + `def.morphism-of-sites` 景的态射 + `def.topos-morphism` 拓扑斯的态射 + `prop.kan-extension-exists` 有余极限时 Kan 延拓总存在 + `prop.filtered-exact` 滤过余极限正合 + `thm.sheafification` 层化 + `thm.sheaf-descent` 层的下降条件 → `prop.lex-continuous-topos-morphism` 保有限极限的连续函子与景态射

**连续映射。** 开集按包含关系组成的小范畴中，有限极限是有限交，空交为全空间。取原像保持它们。若 $(V_j)_j$ 是 $V$ 的开覆盖，则 $(\varphi^{-1}(V_j))_j$ 是 $\varphi^{-1}(V)$ 的开覆盖，并且 $\varphi^{-1}(V_j\cap V_k)=\varphi^{-1}(V_j)\cap\varphi^{-1}(V_k)$。由 `thm.sheaf-descent`，$X$ 上层 $F$ 的层条件给出 $V\mapsto F(\varphi^{-1}(V))$ 的层条件。所以取原像是连续函子，前半部分适用。∎
