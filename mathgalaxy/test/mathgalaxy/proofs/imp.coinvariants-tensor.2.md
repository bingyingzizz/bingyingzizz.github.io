# 用商模和张量积的泛性质识别余不变量
`imp.coinvariants-tensor` · 推出 · strong 边 · 根 `../`

`def.coinvariant-functor` 余不变量 + `def.quotient-module` 商模 + `prop.quotient-module-universal` 商模的泛性质 + `prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.tensor-right-exact` 张量函子右正合 + `def.adjoint` 伴随函子 → `prop.coinvariants-tensor` 余不变量的张量表达

定义 $R\times M\to M_G$ 为 $(r,m)\mapsto r[m]$。对群环元 $a=\sum_g a_g g$，平凡右群环模的标量作用为 $ra=r\sum_g a_g$，而 $[am]=(\sum_g a_g)[m]$，故该映射是平衡的。由张量积的泛性质得到 $R\otimes_{R[G]} M\to M_G$。反向令 $[m]\mapsto1\otimes m$；由于 $1\otimes(gm-m)=1g\otimes m-1\otimes m=0$，良定义。两个构造互逆且自然。由 `prop.tensor-right-exact`，张量函子右正合，故余不变量右正合。
