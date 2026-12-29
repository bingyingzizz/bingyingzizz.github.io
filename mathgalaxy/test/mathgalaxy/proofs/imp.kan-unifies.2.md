# Kan 延拓的泛性质 $\implies$ 余极限与右伴随的刻画
`imp.kan-unifies` · 推出 · strong 边 · 根 `../`

`prop.adjunction-triangles` 单位、余单位与三角等式 + `def.kan-extension` Kan 延拓 + `def.limit` 极限/余极限 + `def.adjunction-unit` 单位与余单位 → `ex.kan-extension` Kan 延拓的两个例子

**(2)（必要性）** 设 $F\dashv G$，单位 $\eta$、余单位 $\varepsilon$。对任意函子 $K:\mathcal{C}\to\mathcal{E}$，$(KG,K\eta)$ 是 $K$ 沿 $F$ 的左 Kan 延拓：映射
$$\operatorname{Nat}(KG,H)\to\operatorname{Nat}(K,HF),\qquad\beta\mapsto(\beta F)\circ(K\eta)$$
有逆 $\gamma\mapsto(H\varepsilon)\circ(\gamma G)$；从 $\gamma$ 出发，用 $\gamma$ 对 $\eta$ 的自然性把复合写成 $(H\varepsilon F)\circ(HF\eta)\circ\gamma$；从 $\beta$ 出发，用 $\beta$ 对 $\varepsilon$ 的自然性得到 $\beta\circ(KG\varepsilon)\circ(K\eta G)$。两者分别化回原变换，用的是

> 续见 proofs/imp.kan-unifies.3.md
