# 取投射的纤维作闭开基，再把有限子覆盖不交化
`imp.stone-clopen-refinement` · 推出 · strong 边 · 根 `../`

`def.stone-space` Stone 空间 + `def.clopen` 闭开集 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.profinite` 投射有限空间 + `def.product-topology` 积拓扑 + `def.compact` 紧 → `prop.stone-clopen-refinement` Stone 空间的闭开加细

**① 先取有限闭开子覆盖。** 给定开覆盖 $(U_{\alpha})$。对每个 $s\in S$ 取一个含 $s$ 的成员 $U_{\alpha}$，由上一步取含 $s$ 的闭开集 $D_s\subseteq U_\alpha$。$S$ 紧，故其中有限个 $D_1,\ldots,D_m$ 覆盖 $S$，设 $D_j\subseteq U_{\alpha(j)}$。

**② 再两两不交化。** 记 $D^{1}_{j}:=D_{j}$、$D^{0}_{j}:=S\setminus D_{j}$，对每个 $\varepsilon\in\{0,1\}^{m}$ 取
$$C_{\varepsilon}:=D^{\varepsilon_{1}}_{1}\cap\cdots\cap D^{\varepsilon_{m}}_{m}.$$
有限个闭开集之交闭开，所以每个 $C_{\varepsilon}$ 闭开。每个点恰属于一个 $C_{\varepsilon}$，因而它们两两不交，并为 $S$。去掉空集，得到有限族 $(C_{r})$。

> 续见 proofs/imp.stone-clopen-refinement.3.md
