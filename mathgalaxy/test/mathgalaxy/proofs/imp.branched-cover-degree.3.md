# 用紧性统一缩小目标圆盘，再由连通性得到常数
`imp.branched-cover-degree` · 推出 · strong 边 · 根 `../`

`prop.ramification-local-form` 分歧指数的局部标准形 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.covering-space` 覆叠空间 → `prop.branched-cover-degree` 分支覆盖的次数与纤维重数

**次数。** 若 $r\notin B$，则各 $e_q=1$，$p$ 把每个 $U_q$ 同胚地映到 $V$。把 $V$ 再缩小到避开有限集 $B$，就得到 `def.covering-space` 要求的均匀覆叠邻域，所以限制映射是有限层覆叠。对任意 $r$，令
$$m(r)=\sum_{p(q)=r}e_q.$$
取上述 $V$。$V$ 中异于 $r$ 的点在 $U_q$ 内恰有 $e_q$ 个原像，它们的坐标 $z$ 都不为零，那里导数非零，故分歧指数都是 $1$。因此 $m$ 在 $V$ 上恒等于 $m(r)$。$m$ 局部恒定而 $X$ 连通，故 $m$ 是常数 $d$。在 $B$ 之外它就是原像的个数，即层数。
