# 两次闭加细控制开扩张
`imp.pcp-michael-refinement` · 推出 · strong 边 · 根 `../`

`prop.t3-shrink` T₃ 的邻域收缩判据 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `ax.choice` 选择公理 + `def.paracompact` 仿紧空间 + `def.locally-finite-family` 局部有限族 + `def.refinement` 覆盖的加细 → `thm.michael-paracompact` Michael 仿紧判别法

再次应用 `prop.locally-finite-closure`，局部有限闭族的任意子族之并仍闭。因此 $V_i$ 开，且 $F_i\subseteq V_i\subseteq U_i$。任给 $x\in X$，取其只遇到有限多个 $G_j$ 的开邻域 $W$。若 $W$ 遇到 $V_i$，交点落在某个 $G_j$ 中，按定义该 $G_j$ 必遇到 $F_i$。这样的 $j$ 只有有限个，每个又只对应有限个 $i$。且 $F_i\subseteq V_i$ 已保证这些开集覆盖 $X$，所以 $\{V_i\}$ 是所求的局部有限开加细。
