# 网收敛与滤子收敛等价
`eq.net-filter` · 推出 · strong 边 · 根 `../`

`def.net` 网 + `def.filter` 滤子 + `def.topological-convergence` 极限（滤子/网） → `prop.net-tail-filter-convergence` 网与尾滤子的收敛等价

反之，从任一指标起的尾部值集正是该指标的第一分量：其后各指标的第二分量都属于这个集合，且保持第一分量不变即可遍取其中每一点。因此网最终落在某个集合中当且仅当这个集合属于原滤子，即所得网的尾滤子就是 $\mathcal{F}$。应用于每个邻域即得逆向。

> 每个网给出尾滤子，每个滤子也给出一个网。两种构造都保持极限。 超滤子与万有网的进一步关系见 `prop.net-universal-ultrafilter`。
