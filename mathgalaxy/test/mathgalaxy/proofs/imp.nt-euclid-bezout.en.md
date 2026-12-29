# imp.nt-euclid-bezout · implication (derived) · draft translation

thm.euclid-algorithm + prop.integer-divisibility-laws ⇒ thm.bezout

Bézout coefficients by successive back-substitution of remainders

The Euclidean algorithm already gives an integral linear combination for the last nonzero remainder $d=\gcd(a,b)$: $d=ua+vb$. If one input is zero, taking the absolute value of the other gives such a representation directly.

Conversely, since $d\mid a$ and $d\mid b$, the linear-combination property of divisibility ensures that every $u'a+v'b$ is a multiple of $d$. Multiplying both coefficients above by an arbitrary integer gives every integer multiple of $d$. Therefore $\{u'a+v'b:u',v'\in\mathbb Z\}=d\mathbb Z$.

[Chinese original](./imp.nt-euclid-bezout.md)
