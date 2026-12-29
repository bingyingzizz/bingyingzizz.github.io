# 两次闭加细控制开扩张
`imp.pcp-michael-refinement` · 推出 · strong 边 · 根 `../`

`prop.t3-shrink` T₃ 的邻域收缩判据 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `ax.choice` 选择公理 + `def.paracompact` 仿紧空间 + `def.locally-finite-family` 局部有限族 + `def.refinement` 覆盖的加细 → `thm.michael-paracompact` Michael 仿紧判别法

仿紧时取局部有限开加细即可。反过来，设每个开覆盖都有局部有限加细。

**先得到闭加细。** 给定开覆盖 $\mathcal U$。由 `prop.t3-shrink` 和选择公理，为每点选开邻域，其闭包落在某个覆盖成员中。对这些邻域组成的开覆盖用假设，然后取加细各成员的闭包，得到闭加细 $\{F_i\}$。由 `prop.locally-finite-closure`，它仍局部有限。为每个 $i$ 选 $U_i\in\mathcal U$ 使 $F_i\subseteq U_i$。

> 续见 proofs/imp.pcp-michael-refinement.2.md
