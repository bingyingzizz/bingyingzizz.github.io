# 保极限给出左正合，紧提升给出覆盖意义下的满
`def-dep.exacttopo-abtopabcond` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `prop.abtop-to-abcond` 拓扑阿贝尔群的凝聚态化 + `prop.weak-hausdorff-basic` 弱 Hausdorff 的基本性质 + `prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `ax.choice` 选择公理 → `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性

对每个 $s\in S$ 用 `ax.choice` 选 $k_s\in K$ 满足 $v(k_s)=f(s)$。这组选择在 $S$ 上未必连续。先给底集 $I=S_{\mathrm{disc}}$ 离散拓扑，再用 `prop.free-chaus-universal` 将 $s\mapsto s$ 与 $s\mapsto k_s$ 分别延拓为
$$p:\beta I\longrightarrow S,\qquad h:\beta I\longrightarrow K.$$
由于 $p$ 的像已含 $S$ 的全部点，它是满射。由 `prop.free-chaus-clopen` 的基数估计，每个超滤子都是 $I$ 的幂集的子集，故 $\#(\beta I)\le 2^{2^{\#I}}<\kappa$，最后一步用 

> 续见 proofs/def-dep.exacttopo-abtopabcond.3.md
