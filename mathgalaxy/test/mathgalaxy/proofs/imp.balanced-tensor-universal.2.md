# 将平衡映射线性延拓后对关系取商
`imp.balanced-tensor-universal` · 推出 · strong 边 · 根 `../`

`def.tensor-module` 张量积 + `prop.quotient-group-universal` 商群的泛性质 + `def.balanced-map` 平衡双加性映射 → `prop.balanced-tensor-universal` 平衡映射的万有性质

设 $R$ 交换。固定 $r$，映射 $(m,n)\mapsto mr\otimes n$ 双加，且 $(ms)r\otimes n=(mr)s\otimes n=mr\otimes sn$，故诱导加法群自同态 $T_r$。由双加性和右模公理，$T_{r+s}=T_r+T_s$、$T_rT_s=T_{rs}$、$T_1=\mathrm{id}$ 在纯张量上成立，因而在全群成立。令 $rx=T_r(x)$ 就得到所需模结构，生成性还保证唯一性。

检验 $h(rx)=rh(x)$ 只须取 $x=m\otimes n$，这正是 $B(mr,n)=rB(m,n)$。由平衡性，同时有 $B(m,rn)=rB(m,n)$。
