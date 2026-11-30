const keyGeneratorsKeys = {
    IP: 'ip',
    ANONYMOUS_ACCOUNT: 'anonymousAccount',
    TOKEN: 'token',
    QUERY_TOKEN: 'queryToken',
    USER: 'user',

}

const authBasePath = {
    v1: '/v1/auth'
}

const v1AuthBasePath = authBasePath.v1;
const v1 = {
    [`${v1AuthBasePath}/login`]: {
        windowMs: 1 * 60 * 1000,
        limit: 3,
        keyGenerator: keyGeneratorsKeys.ANONYMOUS_ACCOUNT
    },
    [`${v1AuthBasePath}/signup`]: {
        windowMs: 1 * 60 * 1000,
        limit: 3,
        keyGenerator: keyGeneratorsKeys.ANONYMOUS_ACCOUNT
    },
    [`${v1AuthBasePath}/forgot-password`]: {
        windowMs: 1 * 60 * 1000,
        limit: 2,
        keyGenerator: keyGeneratorsKeys.ANONYMOUS_ACCOUNT
    },
    [`${v1AuthBasePath}/reset-password`]: {
        windowMs: 1 * 60 * 1000,
        limit: 2,
        keyGenerator: keyGeneratorsKeys.QUERY_TOKEN
    },
    [`${v1AuthBasePath}/logout`]: {
        windowMs: 5 * 60 * 1000,
        limit: 5,
        keyGenerator: keyGeneratorsKeys.USER
    },
    [`${v1AuthBasePath}/refresh`]: {
        windowMs: 15 * 60 * 1000,
        limit: 5,
        keyGenerator: keyGeneratorsKeys.TOKEN
    },
    [`${v1AuthBasePath}/verify`]: {
        windowMs: 1 * 60 * 1000,
        limit: 200,
        keyGenerator: keyGeneratorsKeys.TOKEN
    },
    [`${v1AuthBasePath}/verify-email`]: {
        windowMs: 1 * 60 * 1000,
        limit: 3,
        keyGenerator: keyGeneratorsKeys.TOKEN
    },
    [`${v1AuthBasePath}/oidc/google`]: {
        windowMs: 1 * 60 * 1000,
        limit: 3,
        keyGenerator: keyGeneratorsKeys.IP
    },
    [`${v1AuthBasePath}/oidc/google/callback`]: {
        windowMs: 1 * 60 * 1000,
        limit: 10,
        keyGenerator: keyGeneratorsKeys.IP
    }
};

const rateLimitConfig = {
    v1
}


module.exports = {
    rateLimitConfig,
    keyGeneratorsKeys
}