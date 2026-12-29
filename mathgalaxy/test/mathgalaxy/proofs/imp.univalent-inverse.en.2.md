# imp.univalent-inverse · implication · draft translation

Take $0<|w|<\delta$. By `thm.rouche`, $F-w$ has $m$ zeros counting multiplicities in the disk. None is the center and all have nonzero derivative, hence are simple. Injectivity forces $m=1$, i.e. $f'(z_0)\ne0$.

By `thm.open-mapping` the image is an open set and the inverse continuous. Write $y_0=f(z_0)$; as $y\to y_0$, $z=f^{-1}(y)\to z_0$, so
$$\frac{f^{-1}(y)-f^{-1}(y_0)}{y-y_0}
=\left(\frac{f(z)-f(z_0)}{z-z_0}\right)^{-1}\longrightarrow\frac1{f'(z_0)}.$$
This verifies the reverse-direction condition of `def.biholomorphic`.

[Chinese original](./imp.univalent-inverse.md)
