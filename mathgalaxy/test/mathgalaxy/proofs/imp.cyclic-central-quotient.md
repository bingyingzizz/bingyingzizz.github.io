# 将元素写成生成元幂与中心元
`imp.cyclic-central-quotient` · 推出 · strong 边 · 根 `../`

`def.quotient-group` 商群 + `def.cyclic-group` 循环群 + `def.abelian-group` 阿贝尔群 → `lem.cyclic-central-quotient` 中心商循环则交换

任取 $z\in Z$ 和 $g\in G$，都有 $gzg^{-1}=z$，故 $Z\trianglelefteq G$。取 $a\in G$ 使 $aZ$ 生成 $G/Z$。任意 $g_1,g_2\in G$ 可写成 $g_i=a^{m_i}z_i$，其中 $m_i\in\mathbb Z$、$z_i\in Z$。因为 $z_i$ 与一切元素交换而 $a$ 的幂彼此交换，
$$g_1g_2=a^{m_1+m_2}z_1z_2=g_2g_1.$$
故 $G$ 是阿贝尔群。∎

> 设 $Z$ 是群 $G$ 的子群，且 $Z$ 中元素与 $G$ 的所有元素交换。于是 $Z$ 在 $G$ 中正规。若商群 $G/Z$ 是循环群，则 $G$ 是阿贝尔群。
