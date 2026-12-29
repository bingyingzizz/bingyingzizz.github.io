# 利用余积和满态射的拉回稳定性
`imp.precanonical-site` · 推出 · strong 边 · 根 `../`

`def.pretopos` 预拓扑斯 → `prop.precanonical-site` 预标准覆盖的三条公理

同构本身是满态射，故单支同构族是覆盖。沿 $Y\to X$ 拉回覆盖，由有限余积的万有性，$\coprod_i (Y\times_X X_i)\to Y$ 正是原余积映射的拉回。满态射在拉回下稳定，故这仍是覆盖。

若每个 $X_i$ 又有有限覆盖 $(X_{ij}\to X_i)_j$，复合族仍有限。设两个态射 $u,v:X\to Z$ 在每个 $X_{ij}$ 上相等。固定 $i$，由余积泛性质，它们在 $\coprod_j X_{ij}$ 上相等。消去满态射 $\coprod_j X_{ij}\to X_i$，知它们在 $X_i$ 上相等。再对第一层覆盖作同样的消去，得 $u=v$。这正说明 $\coprod_{i,j}X_{ij}\to X$ 满，故传递公理成立。
