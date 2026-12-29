# 两次闭加细控制开扩张
`imp.pcp-michael-refinement` · 推出 · strong 边 · 根 `../`

`prop.t3-shrink` T₃ 的邻域收缩判据 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `ax.choice` 选择公理 + `def.paracompact` 仿紧空间 + `def.locally-finite-family` 局部有限族 + `def.refinement` 覆盖的加细 → `thm.michael-paracompact` Michael 仿紧判别法

**再控制扩张。** 每点有仅与有限多个 $F_i$ 相交的开邻域。对这些邻域组成的覆盖重复上一步，得到局部有限闭覆盖 $\{G_j\}$，每个 $G_j$ 只遇到有限多个 $F_i$。令

$$V_i=U_i\setminus\bigcup_{j:\,G_j\cap F_i=\emptyset}G_j.$$

> 续见 proofs/imp.pcp-michael-refinement.3.md
