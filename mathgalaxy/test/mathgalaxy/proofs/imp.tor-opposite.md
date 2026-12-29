# 在一个消解上逐次翻转张量因子
`imp.tor-opposite` · 推出 · strong 边 · 根 `../`

`prop.tor-balanced` 挠积的双边算法 + `def.opposite-ring` 反环 + `def.tor` 挠积 + `prop.balanced-tensor-universal` 平衡映射的万有性质 → `prop.tor-opposite` 反环上的挠积换序

取 $M$ 的右 $R$-模投射消解 $P_\bullet\to M$。左 $R^{\mathrm{op}}$-模结构由 $r^{\mathrm{op}}p=pr$ 给出。作这个改写，模同态、满射及提升问题完全相同，故各项仍投射，底层加法群不变，正合性也不变。

在每一度令 $p\otimes y\mapsto y\otimes p$。左边的平衡关系 $pr\otimes y=p\otimes ry$ 对应右边的
$$y\otimes r^{\mathrm{op}}p=yr^{\mathrm{op}}\otimes p.$$
由 `prop.balanced-tensor-universal` 得到同态，再翻转一次即为逆。因微分只作用在 $P_\bullet$ 上，这些映射与微分交换。

> 续见 proofs/imp.tor-opposite.2.md
