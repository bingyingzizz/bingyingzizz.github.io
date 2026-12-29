# 商环与模的张量积
`imp.mg4h1-tensor-quotient` · 推出 · strong 边 · 根 `../`

`def.tensor-module` 张量积 + `prop.balanced-tensor-universal` 平衡映射的万有性质 → `cor.tensor-quotient` 商环与模的张量积

映射 $(r+I,m)\mapsto rm+IM$ 良定、双线性且 $R$-平衡，诱导 $f:(R/I)\otimes_R M\to M/IM$。反向映射 $g(m+IM)=(1+I)\otimes m$ 良定，因为对 $i\in I$，$(1+I)\otimes im=(i+I)\otimes m=0$。两复合在生成元 $m+IM$ 与纯张量 $(r+I)\otimes m$ 上恒等，故互逆。若 $h:M\to N$ 为模同态，$h(IM)\subseteq IN$，由上述公式知同构与 $h$ 诱导的两侧映射交换。 由 $f((sr+I)\otimes m)=s(rm+IM)$ 及 $g(sm+IM)=(1+I)\otimes sm=s((1+I)\otimes m)$，两映射均为 $R$-线性。
