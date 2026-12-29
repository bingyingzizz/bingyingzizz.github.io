# 用对角态射与余对角态射恢复加法
`imp.hom-enrichment-unique` · 推出 · strong 边 · 根 `../`

`def.additive-category` 加法范畴 + `def.pre-additive-category` 预加法范畴 + `def.zero-object` 零对象 + `prop.biproduct-is-product` 二元积与余积的等价性 → `prop.hom-enrichment-unique` 预加性结构唯一

给定 $f_1,f_2:M\to N$，由积的泛性质，唯一确定 $d:M\oplus M\to N\oplus N$ 使 $p_j^Nd=f_jp_j^M$。对任一候选加法，因 $p_j^Ni_j^N=1_N$ 且 $j\ne k$ 时 $p_j^Ni_k^N=0_{N,N}$，有
$$p_j^N(i_1^Nf_1+i_2^Nf_2)=f_j=p_j^Nd\Delta_M.$$
两个投影共同确定态射，故 $i_1^Nf_1+i_2^Nf_2=d\Delta_M$。再左复合 $\nabla_N$，得到
$$f_1+f_2=\nabla_N d\Delta_M.$$
右端只用已经固定的范畴数据，所以加法唯一。
