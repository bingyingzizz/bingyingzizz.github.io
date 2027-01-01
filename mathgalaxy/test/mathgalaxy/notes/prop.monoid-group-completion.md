# 幺半群的群化　`prop.monoid-group-completion`　·　说明
根 `../`

$\eta_M$ 未必是单射。例如在乘法幺半群 $\{0,1\}$ 中有 $0\cdot0=0$。群中满足 $x^2=x$ 的元素只有单位元，所以 $0$ 与 $1$ 的像相同，群化是平凡群。

$M$ 不交换时，群化也未必交换。以集合 $X$ 为字母表的自由幺半群，其群化是 $X$ 上的自由群。若 $M$ 交换，则各 $\eta_M(a)$ 两两交换并生成 $G(M)$，所以 $G(M)$ 是阿贝尔群。这时它就是由形式差构造的 Grothendieck 群。

群化添加逆元，交换化则把已有的群变成阿贝尔群，后者见 `prop.abelianization`。

若把 $M$ 看作单对象范畴 $BM$，全部态射组成集合 $W$，则群化是 `prop.localization-paths` 的特例：保持单对象的局部化 $BM[W^{-1}]$ 中每支箭头均可逆，取该对象的自同构群便得到群化。其泛性质的识别见 `imp.monoid-group-completion-localization`。
