# 正合函子　`def.exact-functor`　·　说明
根 `../`

判别左正合性可以检验有限积和等化子，见 `prop.preserves-products-kernels`。例如遗忘函子 $\mathbf{Ab}\to\mathbf{Set}$ 左正合而不右正合。它保所有小极限，却把始对象零群送到单点集，而集合范畴的始对象是空集。

阿贝尔范畴之间的函子左正合，当且仅当它是加法函子并且保持核，见 `prop.left-exact-criterion`。对加法函子，只检验短正合列就够了，见 `prop.exact-functor-short-exact`。

右伴随左正合、左伴随右正合，见 `thm.right-adjoint-preserves-limits`。

这里的正合性只要求同时保持有限极限与有限余极限，不涉及无限积或无限余积。
