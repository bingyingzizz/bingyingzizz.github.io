# 在平衡映射的泛性质中取交换环
`imp.module-tensor-universal` · 推出 · strong 边 · 根 `../`

`prop.balanced-tensor-universal` 平衡映射的万有性质 + `prop.zmod-is-ab` Z-模就是阿贝尔群 → `prop.module-tensor-universal` 张量积对双线性映射万有

令 $ma=am$。交换性给出 $(ma)b=b(am)=(ab)m=m(ab)$，因此可把 $M$ 作右模。由平衡映射的泛性质，群同态 $h:M\otimes_kN\to P$ 与平衡双加性映射 $B(m,n)=h(m\otimes n)$ 一一对应。张量积由纯张量生成，且 $a(m\otimes n)=(am)\otimes n$，所以 $h$ 是 $k$-线性的，当且仅当 $B(am,n)=aB(m,n)$ 恒成立。于是 $k$-线性同态恰对应满足 $B(am,n)=aB(m,n)=B(m,an)$ 的双加性映射，即对两个变量分别为 $k$-线性的映射。对应式

> 续见 proofs/imp.module-tensor-universal.2.md
