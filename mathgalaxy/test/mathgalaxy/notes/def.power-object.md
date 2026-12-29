# 指数对象　`def.power-object`　·　说明
根 `../`

在集合范畴中，$Y^X$ 是函数集，求值为 $(f,x)\mapsto f(x)$。拓扑斯中用来分类子对象族的是 `def.subobject-power`。集合和群作用的实例见 `prop.currying`。指数函子的伴随关系见 `prop.exponential-adjunction`。

要与阿贝尔群对象的内 Hom 区分。在 Grothendieck 拓扑斯中，指数对象 $N^M$ 参数化从 $M$ 到 $N$ 的所有映射，对应以 $M$ 作积的函子的右伴随。若 $M,N$ 是阿贝尔群对象，只保留保持加法的映射，就得到 $N^M$ 的子对象 `def.internal-hom`，它对应以 $M$ 作张量积的函子的右伴随。

有的文献把指数对象也称为内部 Hom，凝聚态集的情形见 `prop.cond-internal-hom`。
