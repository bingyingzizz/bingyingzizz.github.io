# 逐一检验导出映射与三处正合
`imp.derived-couple-exact` · 推出 · strong 边 · 根 `../`

`def.exact-couple` 正合偶 → `prop.derived-couple-exact` 导出偶的正合性

下面按元素追踪书写（一般阿贝尔范畴中用广义元素，沿满态射取原像时先作拉回，在满态射覆盖后进行提升）。

**三个映射良定义。**
- $j^{\prime}$：$d\,j(x)=j(kj)x=0$，所以 $j(x)$ 是闭链。若 $i(x)=i(x^{\prime})$，则 $x-x^{\prime}\in\ker i=\operatorname{im}k$，写成 $x-x^{\prime}=k(e)$，于是 $j(x)-j(x^{\prime})=jk(e)=d(e)$。它一般**不是** $0$，但落在 $\operatorname{im}d$ 中，所以同调类 $[j(x)]=[j(x^{\prime})]$。
- $k^{\prime}$：若 $d(e)=jk(e)=0$，则 $k(e)\in\ker j=\operatorname{im}i=D^{\prime}$。若 $e=jk(e_0)$，则 $k(e)=(kj)k(e_0)=0$。
- $i^{\prime}$：$i(D^{\prime})=i^2(D)\subseteq D^{\prime}$。

> 续见 proofs/imp.derived-couple-exact.2.md
