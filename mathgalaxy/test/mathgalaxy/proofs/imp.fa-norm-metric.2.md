# 用差向量定义距离，再由原点距离恢复范数
`imp.fa-norm-metric` · 推出 · strong 边 · 根 `../`

`def.norm` 范数 + `def.metric-space` 距离空间 + `def.convex-set` 凸集 → `prop.norm-induces-metric` 范数诱导的距离

反过来，令 $p(x)=d(x,0)$。距离公理给出正定性，距离的齐次性给出 $p(\lambda x)=|\lambda|p(x)$。由三角不等式和平移不变性，
$$p(x+y)\le d(x+y,y)+d(y,0)=p(x)+p(y).$$
故 $p$ 是范数，且 $d(x,y)=d(x-y,0)=p(x-y)$。任何诱导该距离的范数在 $x$ 上都必须等于 $d(x,0)$，故唯一。

> 反向只用平移不变性与绝对齐次性，球凸无须另加。
