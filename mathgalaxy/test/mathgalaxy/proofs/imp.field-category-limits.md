# 域范畴中的特征障碍与等化子
`imp.field-category-limits` · 推出 · strong 边 · 根 `../`

`lem.field-hom-injective` 保单位域同态为单射 + `def.characteristic` 域的特征 + `def.product` 积 / 余积 + `def.final-initial` 终对象 / 始对象 + `def.equalizer` 等化子 / 余等化子 → `prop.field-category-limits` 域范畴中的特征障碍与等化子

若 $u:K\to L$ 是域同态，由其单射性及 $u(n1_K)=n1_L$，两域中使 $n1=0$ 的整数完全相同。故同态两端的特征相同。若两域特征不同，则没有公共源域或公共靶域，连积锥或余积余锥都不存在。对 $\mathbb Q$ 与 $\mathbb F_2$ 应用此论证，还排除了始对象与终对象。

等值集合含 $0,1$，且对减法和乘法封闭。若 $x$ 非零且 $f(x)=g(x)$，则二者的共同值非零，于是 $f(x^{-1})=f(x)^{-1}=g(x^{-1})$。故等值集合是子域，记为 $E$。若 $h:T\to K$ 满足 $fh=gh$，则其像落在 $E$ 中，限制陪域得到域同态 $T\to E$，再复合含入就得到 $h$。含入是单射，故这种分解唯一。
