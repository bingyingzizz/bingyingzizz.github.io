# 换卡局部表达及欧氏光滑映射的复合
`imp.smooth-map-local-composition` · 推出 · strong 边 · 根 `../`

`def.smooth-map` 光滑映射 + `def.manifold-chart` 图卡 + `prop.continuous-composition` 连续映射的复合 + `thm.chain-rule-multi` 多元链式法则 → `prop.smooth-map-local-composition` 光滑映射的局部判据与复合

只需在每个 $p\in N$ 附近找一对图卡，使 $F$ 的局部表示光滑。换用另一对卡 $(U',\varphi')$、$(V',\psi')$ 后，在共同适用的开集上，新表示为
$$(\psi'\circ\psi^{-1})\circ(\psi\circ F\circ\varphi^{-1})\circ(\varphi\circ(\varphi')^{-1}).$$
两端是光滑换卡。光滑性是局部性质，因此可用任一组生成同一光滑结构的图册来检验。连续性保证每个 $U\cap F^{-1}(V)$ 都开。

> 续见 proofs/imp.smooth-map-local-composition.2.md
