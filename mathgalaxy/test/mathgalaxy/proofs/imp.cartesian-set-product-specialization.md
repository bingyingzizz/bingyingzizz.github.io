# 集合极限取两对象离散图
`imp.cartesian-set-product-specialization` · 推出 · strong 边 · 根 `../`

`prop.set-top-ab-complete` Set、Top、Ab 的完备性 + `def.product` 积 / 余积 + `def.cartesian-product` 笛卡尔积 → `prop.cartesian-product-is-set-product` 笛卡尔积是集合范畴的积

在 `prop.set-top-ab-complete` 的集合分支中，取只有两个对象和各自恒等态射的离散指标范畴，图的两个值为 $X,Y$。相容族条件仅来自恒等态射，因而对任意有序对 $(x,y)\in X\times Y$ 自动成立。一般极限公式此时就是笛卡尔积 $X\times Y$，两投影正是坐标映射。其泛性质正是 `def.product` 的积泛性质：任意一对箭头 $f:Z\to X$ 与 $g:Z\to Y$ 的唯一分解由 $z\mapsto(f(z),g(z))$ 给出。
