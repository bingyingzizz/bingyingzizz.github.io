# 直接验证环公理与嵌入
`imp.ring-unitization` · 推出 · strong 边 · 根 `../`

`def.ring` 环 + `def.module` 模 + `def.ideal` 理想 → `prop.ring-unitization` 非含幺环的单位化

分配律由公式直接得到。对第三个元素 $(t,k)$，两种结合方式的第一分量都等于 $rst+nst+mrt+krs+nmt+nks+mkr$；第二分量都是 $nmk$。

乘以 $(0,1)$ 保持任意元素。$(s,m)(r,0)$ 与 $(r,0)(s,m)$ 的第二分量为零，故像是理想，嵌入显然单且保乘法。

对模中元素 $x$，两次作用与乘积作用展开后都等于 $r(sx)+n(sx)+m(rx)+nm x$，这里用了原作用的结合性和双加性，$(0,1)$ 作用为恒等。 ∎

> 结合环 $R$ 的单位化是含幺环 $R\oplus\mathbb Z$，乘法为 $(r,n)(s,m)=(rs+ns+mr,nm)$，单位元为 $(0,1)$。映射 $r\mapsto(r,0)$ 把 $R$ 嵌为双边理想。阿贝尔群 $M$ 上结合且双加的 $R$-作用按 $(r,n)v=rv+nv$ 延拓为含幺模作用。
