# 切片景上的直和公式
`imp.abelian-slice-sums` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `prop.slice-topos` 切片拓扑斯 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.preserves-products-kernels` 保有限积与等化子推出左正合 → `prop.abelian-slice-adjunction` 切片上的正合左伴随

核与有限积逐对象计算。对切片层的同态，直和上的像为零当且仅当每个分量的像为零；有限个有限支撑集之并仍有限，故直和构造也保持有限积。于是 $B\mapsto P_B$ 保持核与有限积。再用阿贝尔层化的正合性，$j_{X!}$ 仍保持核与有限积。两箭头的等化子是它们之差的核，而上述构造保持加法，故也保持等化子，从而保持有限极限。由右伴随保极限的对偶，左伴随还保持余极限，因而正合。
