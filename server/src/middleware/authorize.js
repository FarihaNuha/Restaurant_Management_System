import ApiError from '../utils/ApiError.js';
import { ROLE_HIERARCHY, ROLE_PERMISSIONS } from '../utils/constants.js';

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      throw ApiError.unauthorized('Authentication required');
    }

    if (allowedRoles.length === 0) {
      return next();
    }

    const userRole = req.user.role;
    const userLevel = ROLE_HIERARCHY[userRole];

    const hasAccess = allowedRoles.some((role) => {
      const requiredLevel = ROLE_HIERARCHY[role];
      if (requiredLevel === undefined) return false;
      if (userLevel === undefined) return false;
      if (userRole === 'super_admin') return true;
      return userLevel <= requiredLevel;
    });

    if (!hasAccess) {
      throw ApiError.forbidden('Insufficient permissions for this action');
    }

    next();
  };
};

const hasPermission = (permission) => {
  return (req, res, next) => {
    if (!req.user) {
      throw ApiError.unauthorized('Authentication required');
    }

    const permissions = ROLE_PERMISSIONS[req.user.role];
    if (!permissions) {
      throw ApiError.forbidden('Insufficient permissions');
    }

    if (permissions.includes('*') || permissions.includes(permission)) {
      return next();
    }

    const isWildcard = permissions.some((p) => {
      if (p.endsWith(':all')) {
        const resource = p.split(':')[0];
        return permission.startsWith(resource);
      }
      return false;
    });

    if (isWildcard) return next();

    throw ApiError.forbidden('Insufficient permissions for this action');
  };
};

authorize.hasPermission = hasPermission;

export default authorize;
